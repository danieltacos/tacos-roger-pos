import { View, Text, Pressable, StyleSheet } from 'react-native';
import { colors, spacing } from '../utils/theme';
import { appInfo, projectInfo, projectCredits } from '../data/project';

/**
 * Pie de página con los datos del proyecto escolar.
 * onPress (opcional): muestra el enlace "Acerca de la app" y lo hace tocable.
 */
export default function Footer({ onPress, style }) {
  const content = (
    <>
      <View style={styles.divider} />
      {projectCredits.map((c) => (
        <Text key={c.label} style={styles.line}>
          <Text style={styles.label}>{c.label}: </Text>
          {c.value}
        </Text>
      ))}
      <Text style={styles.institution}>{projectInfo.institution}</Text>
      <Text style={styles.version}>
        {appInfo.name} · v{appInfo.version}
        {onPress ? <Text style={styles.link}> · Acerca de la app</Text> : null}
      </Text>
    </>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel="Acerca de la app"
        style={({ pressed }) => [styles.footer, pressed && { opacity: 0.7 }, style]}
      >
        {content}
      </Pressable>
    );
  }
  return <View style={[styles.footer, style]}>{content}</View>;
}

const styles = StyleSheet.create({
  footer: { alignItems: 'center', gap: 4, paddingTop: spacing.lg, paddingBottom: spacing.sm },
  divider: { width: 48, height: 3, borderRadius: 2, backgroundColor: colors.primary, marginBottom: spacing.sm },
  line: { color: colors.textMuted, fontSize: 12, textAlign: 'center' },
  label: { color: colors.textDim, fontWeight: '700' },
  institution: { color: colors.text, fontSize: 12, fontWeight: '700', marginTop: spacing.xs, textAlign: 'center' },
  version: { color: colors.textDim, fontSize: 11, marginTop: 2, textAlign: 'center' },
  link: { color: colors.primary, fontWeight: '700' },
});
