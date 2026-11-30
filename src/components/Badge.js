import { View, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../utils/theme';

/** Etiqueta pequeña de estado (Pagada, Stock bajo, etc.). */
export default function Badge({ label, color = colors.primary }) {
  return (
    <View style={[styles.badge, { backgroundColor: `${color}22`, borderColor: `${color}66` }]}>
      <Text style={[styles.text, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  text: { fontSize: 12, fontWeight: '700' },
});
