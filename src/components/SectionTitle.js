import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing } from '../utils/theme';

/** Título de sección con acción opcional a la derecha ("Ver todo"). */
export default function SectionTitle({ title, actionLabel, onAction }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{title}</Text>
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
  title: { color: colors.text, fontSize: 17, fontWeight: '700' },
  action: { color: colors.primary, fontSize: 14, fontWeight: '600' },
});
