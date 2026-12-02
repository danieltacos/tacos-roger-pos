import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing } from '../utils/theme';

/** Título de sección con punto amarillo (como en la página de la taquería) y acción opcional ("Ver todo"). */
export default function SectionTitle({ title, actionLabel, onAction }) {
  return (
    <View style={styles.row}>
      <View style={styles.titleWrap}>
        <View style={styles.dot} />
        <Text style={styles.title}>{title}</Text>
      </View>
      {actionLabel ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text style={styles.action}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.sm,
  },
  titleWrap: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexShrink: 1 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent },
  title: { color: colors.text, fontSize: 17, fontWeight: '800' },
  action: { color: colors.primary, fontSize: 14, fontWeight: '700' },
});
