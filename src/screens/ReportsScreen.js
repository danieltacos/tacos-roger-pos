import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer, Header, Card, Chip, StatCard, SectionTitle, BarChart, BreakdownBars } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency, formatCompactCurrency, formatDate } from '../utils/format';
import {
  PERIODS,
  periodStart,
  paidSalesInPeriod,
  summarize,
  dailyTotals,
  rankProducts,
  totalsByPayment,
  totalsByCategory,
} from '../utils/stats';

const PAYMENT_COLORS = { Efectivo: colors.success, Tarjeta: colors.primary };
const CATEGORY_COLORS = {
  Tacos: colors.primary,
  Especialidades: colors.accent,
  Bebidas: '#4EA8DE',
  Extras: colors.success,
  Otros: colors.textDim,
};

export default function ReportsScreen({ navigation }) {
  const { sales, products, productCategories, categoryEmoji, paymentMethods } = useApp();
  const [period, setPeriod] = useState('Semana');

  const now = new Date();
  const paid = paidSalesInPeriod(sales, period, now);
  const summary = summarize(paid);
  const start = periodStart(period, now);
  const range = period === 'Hoy' ? formatDate(now) : `${formatDate(start)} – ${formatDate(now)}`;

  // La gráfica siempre muestra los últimos 7 días, sin importar el filtro.
  const days = dailyTotals(sales, 7, now);
  const weekTotal = days.reduce((sum, d) => sum + d.total, 0);
  const bestDay = days.reduce((best, d) => (d.total > (best?.total ?? 0) ? d : best), null);

  const top = rankProducts(paid).slice(0, 5);
  const byPayment = totalsByPayment(paid, paymentMethods).map((p) => ({
    ...p,
    color: PAYMENT_COLORS[p.label],
    detail: `${p.count} ${p.count === 1 ? 'venta' : 'ventas'}`,
  }));
  const byCategory = totalsByCategory(paid, products, productCategories).map((c) => ({
    ...c,
    label: categoryEmoji[c.label] ? `${categoryEmoji[c.label]} ${c.label}` : c.label,
    color: CATEGORY_COLORS[c.label] ?? colors.textDim,
    detail: `${c.qty} ${c.qty === 1 ? 'producto' : 'productos'}`,
  }));

  return (
    <ScreenContainer header={<Header title="Reportes" subtitle="Resumen del negocio" onBack={navigation.goBack} />}>
      {/* Filtro de periodo */}
      <View style={styles.chips}>
        {Object.keys(PERIODS).map((p) => (
          <Chip key={p} label={PERIODS[p].label} selected={period === p} onPress={() => setPeriod(p)} />
        ))}
      </View>
      <Text style={styles.range}>
        {PERIODS[period].description} · {range}
      </Text>

      {/* Resumen del periodo */}
      <Card style={styles.hero}>
        <Text style={styles.heroLabel}>Total vendido</Text>
        <Text style={styles.heroValue}>{formatCurrency(summary.total)}</Text>
      </Card>
      <View style={styles.row}>
        <StatCard icon="receipt-outline" label="Ventas" value={String(summary.count)} />
        <StatCard
          icon="trending-up-outline"
          label="Ticket promedio"
          value={formatCurrency(summary.average)}
          color={colors.accent}
        />
      </View>

      {/* Últimos 7 días */}
      <SectionTitle title="Ventas de los últimos 7 días" />
      <Card style={styles.card}>
        <BarChart
          data={days.map((d) => ({
            key: d.key,
            label: d.isToday ? 'Hoy' : d.label,
            sublabel: d.dayNumber,
            value: d.total,
            highlight: d.isToday,
          }))}
          formatValue={formatCompactCurrency}
        />
        <View style={styles.chartFooter}>
          <Text style={styles.footerText}>
            Total 7 días: <Text style={styles.footerStrong}>{formatCurrency(weekTotal)}</Text>
          </Text>
          {bestDay ? (
            <Text style={styles.footerText}>
              Mejor día:{' '}
              <Text style={styles.footerStrong}>
                {bestDay.isToday ? 'hoy' : `${bestDay.label} ${bestDay.dayNumber}`}
              </Text>
            </Text>
          ) : null}
        </View>
      </Card>

      {/* Top 5 */}
      <SectionTitle title="Productos más vendidos" />
      <Card style={styles.card}>
        {top.length === 0 ? (
          <Text style={styles.empty}>Sin ventas en este periodo.</Text>
        ) : (
          top.map((p, i) => (
            <View key={p.productId} style={styles.topRow}>
              <View style={[styles.rank, i === 0 && styles.rankFirst]}>
                <Text style={[styles.rankText, i === 0 && styles.rankTextFirst]}>{i + 1}</Text>
              </View>
              <View style={styles.flex}>
                <Text style={styles.topName} numberOfLines={1}>
                  {p.name}
                </Text>
                <Text style={styles.topMeta}>
                  {p.qty} {p.qty === 1 ? 'vendido' : 'vendidos'}
                </Text>
              </View>
              <Text style={styles.topTotal}>{formatCurrency(p.total)}</Text>
            </View>
          ))
        )}
      </Card>

      {/* Método de pago */}
      <SectionTitle title="Por método de pago" />
      <Card style={styles.card}>
        <BreakdownBars items={byPayment} />
      </Card>

      {/* Categoría */}
      <SectionTitle title="Por categoría" />
      <Card style={styles.card}>
        <BreakdownBars items={byCategory} />
      </Card>

      <Text style={styles.note}>Las ventas canceladas no se cuentan en ningún reporte.</Text>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  chips: { flexDirection: 'row', gap: spacing.sm },
  range: { color: colors.textMuted, fontSize: 13 },
  row: { flexDirection: 'row', gap: spacing.md },
  hero: { backgroundColor: colors.primaryDark, borderColor: colors.primary, gap: 2 },
  heroLabel: { color: colors.onPrimaryMuted, fontSize: 14, fontWeight: '600' },
  heroValue: { color: colors.onPrimary, fontSize: 32, fontWeight: '900' },
  card: { gap: spacing.md },
  chartFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.md,
  },
  footerText: { color: colors.textMuted, fontSize: 13 },
  footerStrong: { color: colors.text, fontWeight: '800' },
  empty: { color: colors.textMuted, textAlign: 'center', paddingVertical: spacing.md },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rank: {
    width: 28,
    height: 28,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankFirst: { backgroundColor: colors.accent },
  rankText: { color: colors.primary, fontWeight: '800' },
  rankTextFirst: { color: colors.onAccent },
  topName: { color: colors.text, fontWeight: '700' },
  topMeta: { color: colors.textMuted, fontSize: 12 },
  topTotal: { color: colors.text, fontWeight: '800' },
  note: { color: colors.textDim, fontSize: 12, textAlign: 'center' },
});
