import { Pressable, Text, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radius, spacing } from '../utils/theme';

const VARIANTS = {
  primary: { bg: colors.primary, fg: colors.onPrimary, border: colors.primary },
  secondary: { bg: colors.secondary, fg: colors.onPrimary, border: colors.secondary },
  outline: { bg: 'transparent', fg: colors.primary, border: colors.primary },
  ghost: { bg: colors.surfaceAlt, fg: colors.text, border: colors.surfaceAlt },
  danger: { bg: 'transparent', fg: colors.danger, border: colors.danger },
};

/**
 * Botón reutilizable.
 * variant: primary | secondary | outline | ghost | danger
 * size: md | sm
 */
export default function Button({ title, onPress, variant = 'primary', size = 'md', icon, style, disabled }) {
  const v = VARIANTS[variant] ?? VARIANTS.primary;
  const small = size === 'sm';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.base,
        small && styles.small,
        { backgroundColor: v.bg, borderColor: v.border },
        (pressed || disabled) && { opacity: 0.6 },
        style,
      ]}
    >
      <View style={styles.row}>
        {icon ? <Ionicons name={icon} size={small ? 16 : 20} color={v.fg} /> : null}
        <Text style={[styles.text, small && styles.textSmall, { color: v.fg }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.md + 2,
    paddingHorizontal: spacing.xl,
    borderRadius: radius.md,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: { paddingVertical: spacing.sm, paddingHorizontal: spacing.md, borderRadius: radius.sm },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  text: { fontSize: 16, fontWeight: '700' },
  textSmall: { fontSize: 13 },
});
