import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../../utils/theme';
import { formatCurrency } from '../../utils/format';

/**
 * Desglose con barras horizontales y porcentaje del total.
 * items: [{ label, total, color?, detail? }]
 */
export default function BreakdownBars({ items, emptyText = 'Sin datos en este periodo.' }) {
  const sum = items.reduce((s, i) => s + i.total, 0);

  if (sum === 0) return <Text style={styles.empty}>{emptyText}</Text>;

  return (
    <View style={styles.list}>
      {items.map((item) => {
        const pct = (item.total / sum) * 100;
        const color = item.color ?? colors.primary;
        return (
          <View key={item.label} style={styles.item}>
            <View style={styles.row}>
              <View style={[styles.dot, { backgroundColor: color }]} />
              <Text style={styles.label} numberOfLines={1}>
                {item.label}
              </Text>
              <Text style={styles.pct}>{Math.round(pct)}%</Text>
              <Text style={styles.total}>{formatCurrency(item.total)}</Text>
            </View>
            <View style={styles.track}>
              <View style={[styles.fill, { width: `${pct}%`, backgroundColor: color }]} />
            </View>
            {item.detail ? <Text style={styles.detail}>{item.detail}</Text> : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  item: { gap: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  dot: { width: 10, height: 10, borderRadius: 5 },
  label: { flex: 1, color: colors.text, fontWeight: '600' },
  pct: { color: colors.textMuted, fontSize: 12, width: 38, textAlign: 'right' },
  total: { color: colors.text, fontWeight: '800', minWidth: 84, textAlign: 'right' },
  track: { height: 8, borderRadius: 4, backgroundColor: colors.surfaceAlt, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 4 },
  detail: { color: colors.textDim, fontSize: 12 },
  empty: { color: colors.textMuted, textAlign: 'center', paddingVertical: spacing.md },
});
