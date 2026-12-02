import {
  Modal,
  View,
  Text,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Chip from '../Chip';
import Button from '../Button';
import FormField from '../FormField';
import OrderItemRow from './OrderItemRow';
import { colors, spacing, radius } from '../../utils/theme';
import { formatCurrency } from '../../utils/format';
import { parseAmount } from '../../utils/validation';

const SERVICE_TYPES = ['Mesa', 'Para llevar'];
const BILLS = [50, 100, 200, 500];

/**
 * Hoja inferior con el resumen del pedido y el cobro.
 * order: { serviceType, tableNumber, note, paymentMethod, cashReceived }
 * onChangeOrder(patch): actualiza campos de order.
 */
export default function OrderSheet({
  visible,
  onClose,
  items,
  total,
  order,
  onChangeOrder,
  errors = {},
  paymentMethods,
  onIncrement,
  onDecrement,
  onRemove,
  onCharge,
}) {
  const insets = useSafeAreaInsets();
  const count = items.reduce((n, i) => n + i.qty, 0);
  const isCash = order.paymentMethod === 'Efectivo';
  const cash = parseAmount(order.cashReceived);
  const hasCash = !Number.isNaN(cash);
  const change = hasCash ? cash - total : 0;
  // Billetes sugeridos: solo los que cubren el total.
  const quickAmounts = BILLS.filter((b) => b > total);

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel="Cerrar pedido" />
        <View style={[styles.sheet, { paddingBottom: insets.bottom + spacing.md }]}>
          <View style={styles.handle} />
          <View style={styles.header}>
            <View style={styles.flex}>
              <Text style={styles.title}>Pedido</Text>
              <Text style={styles.subtitle}>
                {count} {count === 1 ? 'artículo' : 'artículos'}
              </Text>
            </View>
            <Pressable onPress={onClose} hitSlop={10} style={styles.close} accessibilityLabel="Cerrar">
              <Ionicons name="close" size={22} color={colors.text} />
            </Pressable>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* Productos */}
            {items.length === 0 ? (
              <Text style={styles.empty}>El pedido está vacío. Toca un producto para agregarlo.</Text>
            ) : (
              <View>
                {items.map((item) => (
                  <OrderItemRow
                    key={item.productId}
                    item={item}
                    onIncrement={() => onIncrement(item.productId)}
                    onDecrement={() => onDecrement(item.productId)}
                    onRemove={() => onRemove(item.productId)}
                  />
                ))}
              </View>
            )}
            {errors.items ? <Text style={styles.error}>{errors.items}</Text> : null}

            {/* Mesa o para llevar */}
            <View style={styles.section}>
              <Text style={styles.label}>Servicio</Text>
              <View style={styles.chips}>
                {SERVICE_TYPES.map((t) => (
                  <Chip
                    key={t}
                    label={t === 'Mesa' ? '🍽️ Mesa' : '🛍️ Para llevar'}
                    selected={order.serviceType === t}
                    onPress={() => onChangeOrder({ serviceType: t })}
                  />
                ))}
              </View>
              {order.serviceType === 'Mesa' ? (
                <FormField
                  label="Número de mesa"
                  placeholder="Ej. 4"
                  keyboardType="number-pad"
                  value={order.tableNumber}
                  onChangeText={(text) => onChangeOrder({ tableNumber: text })}
                  error={errors.table}
                />
              ) : null}
            </View>

            {/* Nota */}
            <FormField
              label="Nota (opcional)"
              placeholder='Ej. "sin cebolla", "salsa aparte"'
              value={order.note}
              onChangeText={(text) => onChangeOrder({ note: text })}
              multiline
              maxLength={140}
            />

            {/* Total */}
            <View style={styles.totalBox}>
              <Text style={styles.totalLabel}>Total a pagar</Text>
              <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
            </View>

            {/* Método de pago */}
            <View style={styles.section}>
              <Text style={styles.label}>Método de pago</Text>
              <View style={styles.chips}>
                {paymentMethods.map((m) => (
                  <Chip
                    key={m}
                    label={m === 'Efectivo' ? '💵 Efectivo' : '💳 Tarjeta'}
                    selected={order.paymentMethod === m}
                    onPress={() => onChangeOrder({ paymentMethod: m })}
                  />
                ))}
              </View>
            </View>

            {/* Efectivo: con cuánto paga y cambio */}
            {isCash ? (
              <View style={styles.section}>
                <FormField
                  label="Paga con"
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                  value={order.cashReceived}
                  onChangeText={(text) => onChangeOrder({ cashReceived: text })}
                  error={errors.cash}
                />
                <View style={styles.chips}>
                  <Chip
                    label="Exacto"
                    selected={hasCash && cash === total}
                    onPress={() => onChangeOrder({ cashReceived: String(total) })}
                  />
                  {quickAmounts.map((b) => (
                    <Chip
                      key={b}
                      label={`$${b}`}
                      selected={hasCash && cash === b}
                      onPress={() => onChangeOrder({ cashReceived: String(b) })}
                    />
                  ))}
                </View>
                {hasCash && total > 0 ? (
                  <View style={[styles.changeBox, change < 0 && styles.changeBoxShort]}>
                    <Text style={styles.changeLabel}>{change >= 0 ? 'Cambio' : 'Faltan'}</Text>
                    <Text style={[styles.changeValue, change < 0 && { color: colors.danger }]}>
                      {formatCurrency(Math.abs(change))}
                    </Text>
                  </View>
                ) : null}
              </View>
            ) : null}
          </ScrollView>

          <Button
            title={`Cobrar ${formatCurrency(total)}`}
            icon="cash-outline"
            onPress={onCharge}
            disabled={items.length === 0}
            style={styles.charge}
          />
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  backdrop: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.6)' },
  sheet: {
    marginTop: 'auto',
    maxHeight: '92%',
    backgroundColor: colors.background,
    borderTopLeftRadius: radius.lg + 4,
    borderTopRightRadius: radius.lg + 4,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
  },
  handle: {
    alignSelf: 'center',
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginTop: spacing.sm,
  },
  header: { flexDirection: 'row', alignItems: 'center', paddingVertical: spacing.md },
  title: { color: colors.text, fontSize: 22, fontWeight: '900' },
  subtitle: { color: colors.textMuted, fontSize: 13 },
  close: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { flexGrow: 0 },
  content: { gap: spacing.lg, paddingBottom: spacing.lg },
  empty: { color: colors.textMuted, textAlign: 'center', paddingVertical: spacing.xl },
  section: { gap: spacing.sm },
  label: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  error: { color: colors.danger, fontSize: 12, fontWeight: '600' },
  totalBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.primary,
    padding: spacing.lg,
  },
  totalLabel: { color: colors.text, fontSize: 16, fontWeight: '700' },
  totalValue: { color: colors.primary, fontSize: 28, fontWeight: '900' },
  changeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: `${colors.success}18`,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: `${colors.success}66`,
    padding: spacing.md,
  },
  changeBoxShort: { backgroundColor: `${colors.danger}18`, borderColor: `${colors.danger}66` },
  changeLabel: { color: colors.text, fontSize: 15, fontWeight: '700' },
  changeValue: { color: colors.success, fontSize: 22, fontWeight: '900' },
  charge: { marginTop: spacing.sm },
});
