import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors, radius, spacing } from '../utils/theme';

/** Campo de formulario con etiqueta. Acepta las props de TextInput. */
export default function FormField({ label, hint, style, ...inputProps }) {
  return (
    <View style={[styles.field, style]}>
      <Text style={styles.label}>{label}</Text>
      <TextInput placeholderTextColor={colors.textDim} style={styles.input} {...inputProps} />
      {hint ? <Text style={styles.hint}>{hint}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  label: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text,
    fontSize: 16,
  },
  hint: { color: colors.textDim, fontSize: 12 },
});
