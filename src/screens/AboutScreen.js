import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Card, SectionTitle } from '../components';
import { colors, spacing, radius } from '../utils/theme';
import { appInfo, projectInfo, projectCredits } from '../data/project';

const FEATURES = [
  { icon: 'cart-outline', text: 'Toma de pedidos y cobro con cálculo de cambio' },
  { icon: 'receipt-outline', text: 'Historial de ventas con ticket y cancelación' },
  { icon: 'restaurant-outline', text: 'Administración del menú y sus precios' },
  { icon: 'cube-outline', text: 'Inventario de insumos con descuento automático' },
  { icon: 'stats-chart-outline', text: 'Dashboard y reportes por periodo' },
];

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>
      <View style={styles.flex}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function AboutScreen({ navigation }) {
  return (
    <ScreenContainer header={<Header title="Acerca de" onBack={navigation.goBack} />}>
      <View style={styles.hero}>
        <View style={styles.logo}>
          <Text style={styles.logoEmoji}>🌮</Text>
        </View>
        <Text style={styles.appName}>{appInfo.name}</Text>
        <View style={styles.versionPill}>
          <Text style={styles.versionText}>Versión {appInfo.version}</Text>
        </View>
      </View>

      <SectionTitle title="Descripción" />
      <Card style={styles.card}>
        <Text style={styles.description}>{appInfo.description}</Text>
        {FEATURES.map((f) => (
          <View key={f.text} style={styles.feature}>
            <Ionicons name={f.icon} size={18} color={colors.primary} />
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}
      </Card>

      <SectionTitle title="Proyecto" />
      <Card style={styles.card}>
        {projectCredits.map((c) => (
          <InfoRow key={c.label} {...c} />
        ))}
        <InfoRow icon="business-outline" label="Institución" value={projectInfo.institution} />
      </Card>

      <SectionTitle title="Información técnica" />
      <Card style={styles.card}>
        <InfoRow icon="code-slash-outline" label="Tecnología" value={appInfo.tech} />
        <InfoRow icon="pricetag-outline" label="Versión" value={appInfo.version} />
      </Card>

      <Text style={styles.footer}>
        {projectInfo.institution} · {projectInfo.term}
      </Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { alignItems: 'center', paddingVertical: spacing.lg, gap: spacing.sm },
  logo: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: { fontSize: 48 },
  appName: { color: colors.text, fontSize: 24, fontWeight: '900' },
  versionPill: {
    backgroundColor: `${colors.primary}22`,
    borderColor: `${colors.primary}66`,
    borderWidth: 1,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
  },
  versionText: { color: colors.primary, fontWeight: '700', fontSize: 13 },
  card: { gap: spacing.md },
  description: { color: colors.textMuted, lineHeight: 21 },
  feature: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  featureText: { color: colors.text, flex: 1 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  infoIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoLabel: { color: colors.textMuted, fontSize: 12 },
  infoValue: { color: colors.text, fontWeight: '700', fontSize: 15 },
  footer: { color: colors.textDim, textAlign: 'center', marginTop: spacing.md, fontSize: 12 },
});
