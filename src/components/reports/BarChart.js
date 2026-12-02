import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../../utils/theme';

/**
 * Gráfica de barras verticales hecha solo con Views.
 * data: [{ key, label, sublabel?, value, highlight? }]
 * formatValue: cómo mostrar el valor encima de cada barra.
 */
export default function BarChart({ data, formatValue = String, height = 160, highlightColor = colors.secondary }) {
  const max = Math.max(0, ...data.map((d) => d.value));

  return (
    <View style={styles.chart} accessibilityRole="image" accessibilityLabel="Gráfica de barras">
      {data.map((d) => {
        // Las barras con valor siempre se ven (mínimo 4%); las vacías quedan en 0.
        const pct = max > 0 && d.value > 0 ? Math.max(4, (d.value / max) * 100) : 0;
        return (
          <View key={d.key} style={styles.col}>
            <Text style={[styles.value, d.value === 0 && styles.valueEmpty]} numberOfLines={1}>
              {d.value > 0 ? formatValue(d.value) : '—'}
            </Text>
            <View style={[styles.track, { height }]}>
              <View
                style={[
                  styles.bar,
                  { height: `${pct}%` },
                  d.highlight && { backgroundColor: highlightColor },
                ]}
              />
            </View>
            <Text style={[styles.label, d.highlight && styles.labelHighlight]}>{d.label}</Text>
            {d.sublabel != null ? <Text style={styles.sublabel}>{d.sublabel}</Text> : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  chart: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-end' },
  col: { flex: 1, alignItems: 'center', gap: spacing.xs },
  value: { color: colors.textMuted, fontSize: 10, fontWeight: '600' },
  valueEmpty: { color: colors.textDim },
  track: {
    width: '100%',
    justifyContent: 'flex-end',
    backgroundColor: colors.surfaceAlt,
    borderRadius: 6,
    overflow: 'hidden',
  },
  bar: { width: '100%', backgroundColor: colors.primary, borderRadius: 6 },
  label: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  labelHighlight: { color: colors.text, fontWeight: '800' },
  sublabel: { color: colors.textDim, fontSize: 10, marginTop: -2 },
});
