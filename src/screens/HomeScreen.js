import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, StatCard, Card, SectionTitle, SaleRow, Badge } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency, saleTotal, isToday } from '../utils/format';
import { formatQty, isLowStock } from '../utils/inventory';

const QUICK_ACTIONS = [
  { icon: 'cart', label: 'Nueva venta', route: ROUTES.SELL, color: colors.primary },
  { icon: 'stats-chart', label: 'Reportes', route: ROUTES.REPORTS, color: colors.accent },
  { icon: 'fast-food', label: 'Nuevo producto', route: ROUTES.PRODUCT_FORM, color: colors.secondary },
  { icon: 'cube', label: 'Nuevo insumo', route: ROUTES.SUPPLY_FORM, color: colors.success },
];

export default function HomeScreen({ navigation }) {
  const { business, sales, supplies } = useApp();

  const todaySales = sales.filter((s) => isToday(s.date) && s.status === 'Pagada');
  const todayTotal = todaySales.reduce((sum, s) => sum + saleTotal(s), 0);
  const lowStock = supplies.filter(isLowStock);

  return (
    <ScreenContainer
      header={
        <Header
          title="Tacos el Roger"
          subtitle={`¡Buenas noches, ${business.cashier}! 🌮`}
          actions={[
            { icon: 'stats-chart-outline', label: 'Reportes', onPress: () => navigation.navigate(ROUTES.REPORTS) },
            { icon: 'information-circle-outline', label: 'Acerca de', onPress: () => navigation.navigate(ROUTES.ABOUT) },
          ]}
        />
      }
    >
      <Card style={styles.hero}>
        <Text style={styles.heroLabel}>Ventas de hoy</Text>
        <Text style={styles.heroValue}>{formatCurrency(todayTotal)}</Text>
        <Text style={styles.heroMeta}>Caja abierta desde las 18:00 · Turno noche</Text>
      </Card>

      <View style={styles.row}>
        <StatCard icon="receipt-outline" label="Tickets" value={String(todaySales.length)} />
        <StatCard
          icon="trending-up-outline"
          label="Ticket promedio"
          value={formatCurrency(todaySales.length ? todayTotal / todaySales.length : 0)}
          color={colors.accent}
        />
      </View>

      <SectionTitle title="Accesos rápidos" />
      <View style={styles.grid}>
        {QUICK_ACTIONS.map((a) => (
          <Pressable
            key={a.label}
            style={({ pressed }) => [styles.action, pressed && { opacity: 0.7 }]}
            onPress={() => navigation.navigate(a.route)}
          >
            <View style={[styles.actionIcon, { backgroundColor: `${a.color}22` }]}>
              <Ionicons name={a.icon} size={22} color={a.color} />
            </View>
            <Text style={styles.actionLabel}>{a.label}</Text>
          </Pressable>
        ))}
      </View>

      {lowStock.length > 0 && (
        <>
          <SectionTitle
            title="Insumos por agotarse"
            actionLabel="Ver inventario"
            onAction={() => navigation.navigate(ROUTES.INVENTORY)}
          />
          <Card accent={colors.danger} style={styles.alertCard}>
            {lowStock.map((s) => (
              <View key={s.id} style={styles.alertRow}>
                <Ionicons name="warning-outline" size={16} color={colors.danger} />
                <Text style={styles.alertText}>{s.name}</Text>
                <Badge label={formatQty(s.stock, s.unit)} color={colors.danger} />
              </View>
            ))}
          </Card>
        </>
      )}

      <SectionTitle
        title="Últimas ventas"
        actionLabel="Ver todas"
        onAction={() => navigation.navigate(ROUTES.SALES)}
      />
      {sales.length === 0 ? (
        <Text style={styles.empty}>Aún no hay ventas. ¡A vender! 🌮</Text>
      ) : (
        sales.slice(0, 3).map((sale) => (
          <SaleRow
            key={sale.id}
            sale={sale}
            onPress={() => navigation.navigate(ROUTES.SALE_DETAIL, { saleId: sale.id })}
          />
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.primaryDark, borderColor: colors.primary, gap: 2 },
  heroLabel: { color: '#FFE3D1', fontSize: 14, fontWeight: '600' },
  heroValue: { color: '#FFFFFF', fontSize: 34, fontWeight: '900' },
  heroMeta: { color: '#FFE3D1', fontSize: 12 },
  row: { flexDirection: 'row', gap: spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  action: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  actionIcon: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { color: colors.text, fontWeight: '600', fontSize: 14, flexShrink: 1 },
  alertCard: { gap: spacing.sm },
  alertRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  alertText: { color: colors.text, flex: 1 },
  empty: { color: colors.textMuted, textAlign: 'center', paddingVertical: spacing.lg },
});
