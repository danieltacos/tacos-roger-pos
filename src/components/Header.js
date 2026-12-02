import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, typography } from '../utils/theme';

/**
 * Encabezado reutilizable.
 * - title / subtitle: textos
 * - onBack: si se pasa, muestra flecha para regresar
 * - actions: [{ icon, onPress, label }] botones a la derecha
 */
export default function Header({ title, subtitle, onBack, actions = [] }) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
      {onBack && (
        <Pressable onPress={onBack} hitSlop={10} style={styles.iconButton} accessibilityLabel="Regresar">
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
      )}
      <View style={styles.titles}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actions.map((action) => (
        <Pressable
          key={action.icon}
          onPress={action.onPress}
          hitSlop={10}
          style={styles.iconButton}
          accessibilityLabel={action.label}
        >
          <Ionicons name={action.icon} size={22} color={colors.primary} />
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface, // crema claro, como la barra de la página
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.sm,
  },
  titles: { flex: 1 },
  title: typography.title,
  subtitle: { ...typography.caption, marginTop: 2 },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
