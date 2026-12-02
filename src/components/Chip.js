import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../utils/theme';

/** Chip seleccionable para filtros y opciones. */
export default function Chip({ label, selected, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.chip, selected ? styles.selected : styles.unselected]}
    >
      <Text style={[styles.text, selected && styles.textSelected]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  unselected: { backgroundColor: colors.surface, borderColor: colors.border },
  selected: { backgroundColor: colors.primary, borderColor: colors.primary },
  text: { color: colors.textMuted, fontWeight: '600', fontSize: 14 },
  textSelected: { color: colors.onPrimary },
});
