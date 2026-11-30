import { View, ScrollView, StyleSheet } from 'react-native';
import { colors, spacing } from '../utils/theme';

/**
 * Contenedor base de pantalla: encabezado opcional + contenido con scroll.
 * Pasa scroll={false} si el hijo ya es una lista (FlatList).
 */
export default function ScreenContainer({ header, children, scroll = true, footer, contentStyle }) {
  return (
    <View style={styles.screen}>
      {header}
      {scroll ? (
        <ScrollView
          style={styles.flex}
          contentContainerStyle={[styles.content, contentStyle]}
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      ) : (
        <View style={[styles.flex, contentStyle]}>{children}</View>
      )}
      {footer}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
});
