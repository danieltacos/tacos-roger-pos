import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, spacing } from '../utils/theme';

/** Pantalla mientras se cargan los datos guardados. */
export default function LoadingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🌮</Text>
      <ActivityIndicator size="large" color={colors.primary} />
      <Text style={styles.text}>Cargando datos...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
  },
  emoji: { fontSize: 48 },
  text: { color: colors.textMuted },
});
