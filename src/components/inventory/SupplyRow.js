import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../Card';
import Badge from '../Badge';
import { colors, spacing } from '../../utils/theme';
import { formatQty, isLowStock } from '../../utils/inventory';

/** Renglón de insumo: nombre, existencia vs. mínimo, barra y botón de entrada rápida. Rojo si está bajo el mínimo. */
export default function SupplyRow({ supply, onPress, onAddEntry }) {
  const low = isLowStock(supply);
  // La barra llega al 100% al doble del mínimo.
  const pct = supply.minStock > 0 ? Math.min(1, supply.stock / (supply.minStock * 2)) : 1;
  const barColor = low ? colors.danger : pct < 0.75 ? colors.warning : colors.success;

  return (
    <Card
      onPress={onPress}
      accent={low ? colors.danger : undefined}
      style={[styles.card, low && styles.cardLow]}
    >
      <View style={styles.top}>
        <View style={styles.flex}>
          <Text style={[styles.name, low && styles.textLow]}>{supply.name}</Text>
          <Text style={styles.meta}>Mínimo {formatQty(supply.minStock, supply.unit)}</Text>
        </View>
        <View style={styles.stockWrap}>
          <Text style={[styles.stock, low && styles.textLow]}>{formatQty(supply.stock, supply.unit)}</Text>
          {low ? <Badge label="Bajo mínimo" color={colors.danger} /> : null}
        </View>
        <Pressable
          onPress={onAddEntry}
          hitSlop={8}
          style={({ pressed }) => [styles.entry, pressed && { opacity: 0.6 }]}
          accessibilityLabel={`Registrar entrada de ${supply.name}`}
        >
          <Ionicons name="add" size={20} color={colors.success} />
        </Pressable>
      </View>
      <View style={styles.barTrack}>
        <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: barColor }]} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  card: { gap: spacing.md },
  cardLow: { borderColor: `${colors.danger}88`, backgroundColor: `${colors.danger}14` },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  name: { color: colors.text, fontWeight: '700', fontSize: 15 },
  textLow: { color: colors.danger },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  stockWrap: { alignItems: 'flex-end', gap: 4 },
  stock: { color: colors.text, fontWeight: '800', fontSize: 17 },
  entry: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    borderColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barTrack: { height: 6, borderRadius: 3, backgroundColor: colors.surfaceAlt, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
});
