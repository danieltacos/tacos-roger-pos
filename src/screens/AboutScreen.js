import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Card } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../utils/theme';

const FEATURES = [
  { icon: 'cart-outline', text: 'Toma de pedidos y cobro rápido' },
  { icon: 'receipt-outline', text: 'Historial y detalle de ventas' },
  { icon: 'cube-outline', text: 'Control de insumos e inventario' },
  { icon: 'restaurant-outline', text: 'Administración del menú' },
  { icon: 'stats-chart-outline', text: 'Reportes del negocio' },
];

export default function AboutScreen({ navigation }) {
  const { business } = useApp();

  return (
    <ScreenContainer header={<Header title="Acerca de" onBack={navigation.goBack} />}>
      <View style={styles.hero}>
        <View style={styles.logo}>
          <Text style={styles.logoEmoji}>🌮</Text>
        </View>
        <Text style={styles.appName}>Tacos el Roger POS</Text>
        <Text style={styles.version}>Versión {business.version}</Text>
      </View>

      <Card style={styles.list}>
        <Text style={styles.description}>
          Punto de venta e inventario hecho a la medida para la taquería. Rápido en el
          mostrador, claro en las cuentas.
        </Text>
        {FEATURES.map((f) => (
          <View key={f.text} style={styles.row}>
            <Ionicons name={f.icon} size={18} color={colors.primary} />
            <Text style={styles.rowText}>{f.text}</Text>
          </View>
        ))}
      </Card>

      <Card style={styles.list}>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Negocio</Text>
          <Text style={styles.infoValue}>{business.name}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Tecnología</Text>
          <Text style={styles.infoValue}>React Native + Expo</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Estado</Text>
          <Text style={styles.infoValue}>Prototipo visual (datos de ejemplo)</Text>
        </View>
      </Card>

      <Text style={styles.footer}>Hecho con 🌶️ para Tacos el Roger</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', paddingVertical: spacing.xl, gap: spacing.xs },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  logoEmoji: { fontSize: 48 },
  appName: { color: colors.text, fontSize: 22, fontWeight: '900' },
  version: { color: colors.textMuted },
  list: { gap: spacing.md },
  description: { color: colors.textMuted, lineHeight: 21 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rowText: { color: colors.text },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.md },
  infoLabel: { color: colors.textMuted },
  infoValue: { color: colors.text, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  footer: { color: colors.textDim, textAlign: 'center', marginTop: spacing.lg },
});
