import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../utils/theme';
import { formatCurrency } from '../../utils/format';

function StepButton({ icon, onPress, label }) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={6}
      accessibilityLabel={label}
      style={({ pressed }) => [styles.step, pressed && { opacity: 0.6 }]}
    >
      <Ionicons name={icon} size={18} color={colors.text} />
    </Pressable>
  );
}

/** Renglón del pedido: nombre, precio, cantidad (+ / −), subtotal y quitar. */
export default function OrderItemRow({ item, onIncrement, onDecrement, onRemove }) {
  return (
    <View style={styles.row}>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.unit}>{formatCurrency(item.price)} c/u</Text>
      </View>

      <View style={styles.stepper}>
        <StepButton icon="remove" onPress={onDecrement} label={`Quitar uno de ${item.name}`} />
        <Text style={styles.qty}>{item.qty}</Text>
        <StepButton icon="add" onPress={onIncrement} label={`Agregar uno de ${item.name}`} />
      </View>

      <Text style={styles.total}>{formatCurrency(item.price * item.qty)}</Text>

      <Pressable onPress={onRemove} hitSlop={8} accessibilityLabel={`Quitar ${item.name} del pedido`}>
        <Ionicons name="trash-outline" size={18} color={colors.danger} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  info: { flex: 1 },
  name: { color: colors.text, fontWeight: '700', fontSize: 14 },
  unit: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
  },
  step: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  qty: { color: colors.text, fontWeight: '800', minWidth: 22, textAlign: 'center' },
  total: { color: colors.text, fontWeight: '800', width: 72, textAlign: 'right' },
});
