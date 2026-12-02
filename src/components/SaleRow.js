import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from './Card';
import Badge from './Badge';
import { colors, spacing } from '../utils/theme';
import { formatCurrency, formatTime, formatDate, saleTotal } from '../utils/format';

export const statusColor = (status) => (status === 'Cancelada' ? colors.danger : colors.success);

/** Fila de venta usada en Inicio y en Ventas. */
export default function SaleRow({ sale, onPress, showDate }) {
  const count = sale.items.reduce((n, i) => n + i.qty, 0);

  return (
    <Card onPress={onPress} accent={statusColor(sale.status)} style={styles.card}>
      <View style={styles.iconWrap}>
        <Ionicons name="receipt-outline" size={20} color={colors.primary} />
      </View>
      <View style={styles.info}>
        <Text style={styles.id}>
          {sale.id} · {sale.table}
        </Text>
        <Text style={styles.meta}>
          {showDate ? `${formatDate(sale.date)} · ` : ''}
          {formatTime(sale.date)} · {count} {count === 1 ? 'artículo' : 'artículos'} · {sale.payment}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={[styles.total, sale.status === 'Cancelada' && styles.cancelled]}>
          {formatCurrency(saleTotal(sale))}
        </Text>
        <Badge label={sale.status} color={statusColor(sale.status)} />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1 },
  id: { color: colors.text, fontWeight: '700', fontSize: 15 },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  right: { alignItems: 'flex-end', gap: 4 },
  total: { color: colors.text, fontWeight: '800', fontSize: 16 },
  cancelled: { color: colors.textDim, textDecorationLine: 'line-through' },
});
