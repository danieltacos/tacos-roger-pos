import { useState } from 'react';
import { View, Text, Pressable, ScrollView, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Chip, Button } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency, cartTotal } from '../utils/format';
import { comingSoon } from '../utils/placeholder';

export default function SellScreen() {
  const { products, categories, categoryEmoji, cart, paymentMethods } = useApp();
  // Estado solo visual (filtro y método de pago seleccionados).
  const [category, setCategory] = useState('Todos');
  const [payment, setPayment] = useState(paymentMethods[0]);

  const visible = products.filter((p) => category === 'Todos' || p.category === category);
  const items = cart.reduce((n, i) => n + i.qty, 0);

  return (
    <ScreenContainer
      header={
        <Header
          title="Nueva venta"
          subtitle="Mesa 4 · Cajero: Roger"
          actions={[{ icon: 'trash-outline', label: 'Vaciar', onPress: () => comingSoon('Vaciar el pedido') }]}
        />
      }
      footer={
        <View style={styles.cart}>
          <View style={styles.cartHeader}>
            <Text style={styles.cartTitle}>Pedido actual</Text>
            <Text style={styles.cartCount}>{items} artículos</Text>
          </View>
          {cart.map((item) => (
            <View key={item.productId} style={styles.cartRow}>
              <Text style={styles.cartQty}>{item.qty}×</Text>
              <Text style={styles.cartName} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.cartPrice}>{formatCurrency(item.price * item.qty)}</Text>
            </View>
          ))}
          <View style={styles.payments}>
            {paymentMethods.map((m) => (
              <Chip key={m} label={m} selected={payment === m} onPress={() => setPayment(m)} />
            ))}
          </View>
          <Button
            title={`Cobrar ${formatCurrency(cartTotal(cart))}`}
            icon="cash-outline"
            onPress={() => comingSoon('Cobrar')}
          />
        </View>
      }
    >
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((c) => (
          <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
        ))}
      </ScrollView>

      <View style={styles.grid}>
        {visible.map((p) => {
          const inCart = cart.find((i) => i.productId === p.id);
          return (
            <Pressable
              key={p.id}
              disabled={!p.available}
              onPress={() => comingSoon('Agregar al pedido')}
              style={({ pressed }) => [
                styles.tile,
                inCart && styles.tileActive,
                !p.available && styles.tileDisabled,
                pressed && { opacity: 0.7 },
              ]}
            >
              {inCart ? (
                <View style={styles.qtyBadge}>
                  <Text style={styles.qtyText}>{inCart.qty}</Text>
                </View>
              ) : null}
              <Text style={styles.emoji}>{categoryEmoji[p.category]}</Text>
              <Text style={styles.tileName} numberOfLines={2}>
                {p.name}
              </Text>
              <Text style={styles.tilePrice}>
                {p.available ? formatCurrency(p.price) : 'Agotado'}
              </Text>
              {p.available ? (
                <View style={styles.addIcon}>
                  <Ionicons name="add" size={16} color="#FFF" />
                </View>
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  chips: { gap: spacing.sm, paddingBottom: spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  tile: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    minHeight: 120,
  },
  tileActive: { borderColor: colors.primary },
  tileDisabled: { opacity: 0.4 },
  emoji: { fontSize: 30, marginBottom: spacing.xs },
  tileName: { color: colors.text, fontWeight: '700', fontSize: 14 },
  tilePrice: { color: colors.primary, fontWeight: '800', fontSize: 15, marginTop: spacing.xs },
  addIcon: {
    position: 'absolute',
    right: spacing.md,
    bottom: spacing.md,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBadge: {
    position: 'absolute',
    right: spacing.sm,
    top: spacing.sm,
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  qtyText: { color: '#FFF', fontWeight: '800', fontSize: 12 },
  cart: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  cartHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cartTitle: { color: colors.text, fontWeight: '800', fontSize: 16 },
  cartCount: { color: colors.textMuted, fontSize: 13 },
  cartRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  cartQty: { color: colors.primary, fontWeight: '800', width: 28 },
  cartName: { color: colors.text, flex: 1 },
  cartPrice: { color: colors.text, fontWeight: '600' },
  payments: { flexDirection: 'row', gap: spacing.sm, flexWrap: 'wrap', marginVertical: spacing.xs },
});
