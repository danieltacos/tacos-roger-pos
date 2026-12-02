import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, StatCard, Card, SectionTitle, SaleRow, Footer } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency, formatLongDate, greeting, isToday } from '../utils/format';
import { formatQty, isLowStock } from '../utils/inventory';
import { todaySummary, latestSales } from '../utils/stats';

const QUICK_ACTIONS = [
  { icon: 'cart', label: 'Nueva venta', route: ROUTES.SELL, color: colors.primary },
  { icon: 'cube', label: 'Inventario', route: ROUTES.INVENTORY, color: colors.success },
  { icon: 'restaurant', label: 'Menú', route: ROUTES.MENU, color: colors.secondary },
  { icon: 'stats-chart', label: 'Reportes', route: ROUTES.REPORTS, color: colors.accent },
];

const MAX_ALERTS = 4;

function QuickAction({ icon, label, color, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.action, pressed && { opacity: 0.7 }]}
    >
      <View style={[styles.actionIcon, { backgroundColor: `${color}22` }]}>
        <Ionicons name={icon} size={24} color={color} />
      </View>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

export default function HomeScreen({ navigation }) {
  const { business, sales, supplies, products, categoryEmoji } = useApp();

  const now = new Date();
  const today = todaySummary(sales, now);
  const lastThree = latestSales(sales, 3);
  const lowStock = supplies
    .filter(isLowStock)
    // Los más críticos primero (menor proporción existencia / mínimo).
    .sort((a, b) => a.stock / a.minStock - b.stock / b.minStock);
  const topEmoji = today.topProduct
    ? categoryEmoji[products.find((p) => p.id === today.topProduct.productId)?.category] ?? '🌮'
    : null;

  return (
    <ScreenContainer
      header={
        <Header
          title="Tacos el Roger"
          subtitle={`${greeting(now)}, ${business.cashier} · ${formatLongDate(now)}`}
          actions={[
            { icon: 'information-circle-outline', label: 'Acerca de', onPress: () => navigation.navigate(ROUTES.ABOUT) },
          ]}
        />
      }
    >
      {/* Ventas del día */}
      <Card style={styles.hero} onPress={() => navigation.navigate(ROUTES.SALES)}>
        <View style={styles.heroTop}>
          <Text style={styles.heroLabel}>Ventas de hoy</Text>
          <Ionicons name="chevron-forward" size={18} color={colors.onPrimaryMuted} />
        </View>
        <Text style={styles.heroValue}>{formatCurrency(today.total)}</Text>
        <Text style={styles.heroMeta}>
          {today.count === 0
            ? 'Todavía no hay ventas hoy'
            : `${today.count} ${today.count === 1 ? 'venta cobrada' : 'ventas cobradas'}`}
        </Text>
      </Card>

      <View style={styles.row}>
        <StatCard icon="receipt-outline" label="Ventas" value={String(today.count)} />
        <StatCard
          icon="trending-up-outline"
          label="Ticket promedio"
          value={formatCurrency(today.average)}
          color={colors.accent}
        />
      </View>

      {/* Producto más vendido */}
      <Card style={styles.top}>
        <View style={styles.topIcon}>
          <Text style={styles.topEmoji}>{topEmoji ?? '🏆'}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={styles.topLabel}>Más vendido hoy</Text>
          {today.topProduct ? (
            <>
              <Text style={styles.topName} numberOfLines={1}>
                {today.topProduct.name}
              </Text>
              <Text style={styles.topMeta}>
                {today.topProduct.qty} {today.topProduct.qty === 1 ? 'vendido' : 'vendidos'} ·{' '}
                {formatCurrency(today.topProduct.total)}
              </Text>
            </>
          ) : (
            <Text style={styles.topMeta}>Aparecerá con la primera venta del día.</Text>
          )}
        </View>
      </Card>

      {/* Accesos rápidos */}
      <SectionTitle title="Accesos rápidos" />
      <View style={styles.grid}>
        {QUICK_ACTIONS.map((a) => (
          <QuickAction key={a.label} {...a} onPress={() => navigation.navigate(a.route)} />
        ))}
      </View>

      {/* Alertas de inventario */}
      <SectionTitle
        title={lowStock.length > 0 ? `Stock bajo (${lowStock.length})` : 'Inventario'}
        actionLabel="Ver inventario"
        onAction={() => navigation.navigate(ROUTES.INVENTORY)}
      />
      {lowStock.length === 0 ? (
        <Card accent={colors.success} style={styles.okCard}>
          <Ionicons name="checkmark-circle" size={20} color={colors.success} />
          <Text style={styles.okText}>Todos los insumos están por encima del mínimo.</Text>
        </Card>
      ) : (
        <Card accent={colors.danger} style={styles.alertCard}>
          {lowStock.slice(0, MAX_ALERTS).map((s) => (
            <Pressable
              key={s.id}
              onPress={() => navigation.navigate(ROUTES.SUPPLY_ENTRY, { supplyId: s.id })}
              style={({ pressed }) => [styles.alertRow, pressed && { opacity: 0.6 }]}
              accessibilityLabel={`Registrar entrada de ${s.name}`}
            >
              <Ionicons name="warning" size={16} color={colors.danger} />
              <View style={styles.flex}>
                <Text style={styles.alertName}>{s.name}</Text>
                <Text style={styles.alertMeta}>Mínimo {formatQty(s.minStock, s.unit)}</Text>
              </View>
              <Text style={styles.alertStock}>{formatQty(s.stock, s.unit)}</Text>
              <Ionicons name="add-circle-outline" size={20} color={colors.textMuted} />
            </Pressable>
          ))}
          {lowStock.length > MAX_ALERTS ? (
            <Text style={styles.more}>y {lowStock.length - MAX_ALERTS} más…</Text>
          ) : null}
        </Card>
      )}

      {/* Últimas ventas */}
      <SectionTitle title="Últimas ventas" actionLabel="Ver todas" onAction={() => navigation.navigate(ROUTES.SALES)} />
      {lastThree.length === 0 ? (
        <Text style={styles.empty}>Aún no hay ventas. ¡A vender! 🌮</Text>
      ) : (
        lastThree.map((sale) => (
          <SaleRow
            key={sale.id}
            sale={sale}
            showDate={!isToday(sale.date)}
            onPress={() => navigation.navigate(ROUTES.SALE_DETAIL, { saleId: sale.id })}
          />
        ))
      )}

      <Footer onPress={() => navigation.navigate(ROUTES.ABOUT)} />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  hero: { backgroundColor: colors.primaryDark, borderColor: colors.primary, gap: 2 },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroLabel: { color: colors.onPrimaryMuted, fontSize: 14, fontWeight: '600' },
  heroValue: { color: colors.onPrimary, fontSize: 36, fontWeight: '900' },
  heroMeta: { color: colors.onPrimaryMuted, fontSize: 13 },
  row: { flexDirection: 'row', gap: spacing.md },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  topIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: `${colors.accent}22`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topEmoji: { fontSize: 26 },
  topLabel: { color: colors.primary, fontSize: 12, fontWeight: '700', textTransform: 'uppercase' },
  topName: { color: colors.text, fontSize: 17, fontWeight: '800', marginTop: 2 },
  topMeta: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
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
  actionIcon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  actionLabel: { color: colors.text, fontWeight: '700', fontSize: 14, flexShrink: 1 },
  okCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  okText: { color: colors.text, flex: 1 },
  alertCard: { gap: spacing.md, borderColor: `${colors.danger}88`, backgroundColor: `${colors.danger}14` },
  alertRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  alertName: { color: colors.danger, fontWeight: '700' },
  alertMeta: { color: colors.textMuted, fontSize: 12 },
  alertStock: { color: colors.danger, fontWeight: '800' },
  more: { color: colors.textMuted, fontSize: 13, textAlign: 'center' },
  empty: { color: colors.textMuted, textAlign: 'center', paddingVertical: spacing.lg },
});
