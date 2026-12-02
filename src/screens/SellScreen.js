import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Chip, ProductTile, OrderSheet } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency, cartTotal } from '../utils/format';
import { parseAmount, validateCheckout } from '../utils/validation';
import { confirmAction, notify } from '../utils/dialogs';
import { computeConsumption, findShortages, formatQty } from '../utils/inventory';

const emptyOrder = {
  serviceType: 'Mesa',
  tableNumber: '',
  note: '',
  paymentMethod: 'Efectivo',
  cashReceived: '',
};

export default function SellScreen() {
  const {
    products,
    categories,
    categoryEmoji,
    cart,
    addToCart,
    changeQty,
    removeFromCart,
    clearCart,
    addSale,
    paymentMethods,
    business,
    supplies,
  } = useApp();

  const [category, setCategory] = useState('Todos');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [order, setOrder] = useState(emptyOrder);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const total = cartTotal(cart);
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const visible = products.filter((p) => p.available && (category === 'Todos' || p.category === category));
  const qtyOf = (productId) => cart.find((i) => i.productId === productId)?.qty ?? 0;

  // Después del primer intento de cobro, revalida en vivo.
  const updateOrder = (patch) => {
    const next = { ...order, ...patch };
    // Al cambiar a tarjeta ya no aplica el efectivo recibido.
    if (patch.paymentMethod === 'Tarjeta') next.cashReceived = '';
    setOrder(next);
    if (submitted) setErrors(validateCheckout({ items: cart, total, ...next }));
  };

  const resetOrder = () => {
    clearCart();
    setOrder(emptyOrder);
    setErrors({});
    setSubmitted(false);
  };

  const handleClear = () => {
    confirmAction({
      title: 'Vaciar pedido',
      message: '¿Quitar todos los productos del pedido?',
      confirmLabel: 'Vaciar',
      onConfirm: resetOrder,
    });
  };

  const handleCharge = () => {
    setSubmitted(true);
    const found = validateCheckout({ items: cart, total, ...order });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const table = order.serviceType === 'Mesa' ? `Mesa ${Number(order.tableNumber)}` : 'Para llevar';
    const isCash = order.paymentMethod === 'Efectivo';
    const cash = isCash ? parseAmount(order.cashReceived) : null;
    const change = isCash ? cash - total : null;

    const lines = [
      `${table} · ${count} ${count === 1 ? 'artículo' : 'artículos'}`,
      `Total: ${formatCurrency(total)}`,
      isCash ? `Efectivo: ${formatCurrency(cash)} · Cambio: ${formatCurrency(change)}` : 'Pago con tarjeta',
    ];
    if (order.note.trim()) lines.push(`Nota: ${order.note.trim()}`);

    // Avisa si algún insumo no alcanza (la venta se permite; el inventario queda en 0).
    const shortages = findShortages(supplies, computeConsumption(cart, products));
    if (shortages.length > 0) {
      lines.push('', '⚠️ Inventario insuficiente (quedará en 0):');
      shortages.forEach(({ supply, needed }) =>
        lines.push(`• ${supply.name}: se necesitan ${formatQty(needed, supply.unit)}, hay ${formatQty(supply.stock, supply.unit)}`),
      );
    }

    confirmAction({
      title: 'Confirmar venta',
      message: lines.join('\n'),
      confirmLabel: 'Cobrar',
      destructive: false,
      onConfirm: () => {
        const sale = addSale({
          items: cart,
          total,
          table,
          note: order.note.trim(),
          payment: order.paymentMethod,
          cashReceived: cash,
          change,
          cashier: business.cashier,
        });
        setSheetOpen(false);
        resetOrder();
        notify(
          '¡Venta registrada! 🌮',
          isCash
            ? `${sale.id} · Entrega ${formatCurrency(change)} de cambio.`
            : `${sale.id} · Cobrado ${formatCurrency(total)} con tarjeta.`,
        );
      },
    });
  };

  return (
    <ScreenContainer
      header={
        <Header
          title="Vender"
          subtitle={count > 0 ? `${count} en el pedido · ${formatCurrency(total)}` : 'Toca un producto para agregarlo'}
          actions={
            count > 0 ? [{ icon: 'trash-outline', label: 'Vaciar pedido', onPress: handleClear }] : []
          }
        />
      }
      footer={
        count > 0 ? (
          <View style={styles.bar}>
            <Pressable
              onPress={() => setSheetOpen(true)}
              style={({ pressed }) => [styles.barButton, pressed && { opacity: 0.85 }]}
              accessibilityRole="button"
              accessibilityLabel="Ver pedido y cobrar"
            >
              <View style={styles.barCount}>
                <Text style={styles.barCountText}>{count}</Text>
              </View>
              <Text style={styles.barText}>Ver pedido y cobrar</Text>
              <Text style={styles.barTotal}>{formatCurrency(total)}</Text>
              <Ionicons name="chevron-up" size={18} color={colors.onPrimary} />
            </Pressable>
          </View>
        ) : null
      }
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((c) => (
          <Chip
            key={c}
            label={c === 'Todos' ? c : `${categoryEmoji[c]} ${c}`}
            selected={category === c}
            onPress={() => setCategory(c)}
          />
        ))}
      </ScrollView>

      {visible.length === 0 ? (
        <Text style={styles.empty}>No hay productos disponibles en esta categoría.</Text>
      ) : (
        <View style={styles.grid}>
          {visible.map((p) => (
            <ProductTile
              key={p.id}
              product={p}
              emoji={categoryEmoji[p.category]}
              qty={qtyOf(p.id)}
              onPress={() => addToCart(p)}
            />
          ))}
        </View>
      )}

      <OrderSheet
        visible={sheetOpen}
        onClose={() => setSheetOpen(false)}
        items={cart}
        total={total}
        order={order}
        onChangeOrder={updateOrder}
        errors={errors}
        paymentMethods={paymentMethods}
        onIncrement={(id) => changeQty(id, 1)}
        onDecrement={(id) => changeQty(id, -1)}
        onRemove={removeFromCart}
        onCharge={handleCharge}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chips: { gap: spacing.sm, paddingBottom: spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
  bar: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  barButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  barCount: {
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  barCountText: { color: colors.onPrimary, fontWeight: '900' },
  barText: { color: colors.onPrimary, fontWeight: '800', fontSize: 16, flex: 1 },
  barTotal: { color: colors.onPrimary, fontWeight: '900', fontSize: 17 },
});
