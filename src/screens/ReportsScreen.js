import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ScreenContainer, Header, Card, Chip, StatCard, SectionTitle } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../utils/theme';
import { formatCurrency, saleTotal } from '../utils/format';
import { comingSoon } from '../utils/placeholder';

const PERIODS = ['Hoy', 'Semana', 'Mes'];
const PAYMENT_COLORS = { Efectivo: colors.success, Tarjeta: colors.primary, Transferencia: colors.accent };

export default function ReportsScreen({ navigation }) {
  const { weeklySales, topProducts, sales, paymentMethods } = useApp();
  const [period, setPeriod] = useState('Semana');

  const weekTotal = weeklySales.reduce((sum, d) => sum + d.total, 0);
  const max = Math.max(...weeklySales.map((d) => d.total));
  const best = weeklySales.find((d) => d.total === max);

  const paid = sales.filter((s) => s.status === 'Pagada');
  const byPayment = paymentMethods.map((m) => ({
    method: m,
    total: paid.filter((s) => s.payment === m).reduce((sum, s) => sum + saleTotal(s), 0),
  }));
  const paymentSum = byPayment.reduce((sum, p) => sum + p.total, 0) || 1;

  return (
    <ScreenContainer
      header={
        <Header
          title="Reportes"
          subtitle="Resumen del negocio"
          onBack={navigation.goBack}
          actions={[{ icon: 'share-outline', label: 'Exportar', onPress: () => comingSoon('Exportar reporte') }]}
        />
      }
    >
      <View style={styles.chips}>
        {PERIODS.map((p) => (
          <Chip key={p} label={p} selected={period === p} onPress={() => setPeriod(p)} />
        ))}
      </View>

      <View style={styles.row}>
        <StatCard icon="cash-outline" label="Ventas de la semana" value={formatCurrency(weekTotal)} />
        <StatCard icon="flame-outline" label={`Mejor día (${best.day})`} value={formatCurrency(max)} color={colors.secondary} />
      </View>

      <SectionTitle title="Ventas por día" />
      <Card>
        <View style={styles.chart}>
          {weeklySales.map((d) => (
            <View key={d.day} style={styles.barCol}>
              <Text style={styles.barValue}>{(d.total / 1000).toFixed(1)}k</Text>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.bar,
                    { height: `${(d.total / max) * 100}%` },
                    d.total === max && { backgroundColor: colors.secondary },
                  ]}
                />
              </View>
              <Text style={styles.barLabel}>{d.day}</Text>
            </View>
          ))}
        </View>
      </Card>

      <SectionTitle title="Productos más vendidos" />
      <Card style={styles.list}>
        {topProducts.map((p, i) => (
          <View key={p.name} style={styles.topRow}>
            <Text style={styles.rank}>{i + 1}</Text>
            <View style={styles.flex}>
              <Text style={styles.topName}>{p.name}</Text>
              <Text style={styles.topMeta}>{p.qty} vendidos</Text>
            </View>
            <Text style={styles.topTotal}>{formatCurrency(p.total)}</Text>
          </View>
        ))}
      </Card>

      <SectionTitle title="Métodos de pago" />
      <Card style={styles.list}>
        <View style={styles.stack}>
          {byPayment.map((p) => (
            <View
              key={p.method}
              style={{ flex: p.total / paymentSum, backgroundColor: PAYMENT_COLORS[p.method] }}
            />
          ))}
        </View>
        {byPayment.map((p) => (
          <View key={p.method} style={styles.topRow}>
            <View style={[styles.dot, { backgroundColor: PAYMENT_COLORS[p.method] }]} />
            <Text style={[styles.topName, styles.flex]}>{p.method}</Text>
            <Text style={styles.topMeta}>{Math.round((p.total / paymentSum) * 100)}%</Text>
            <Text style={styles.topTotal}>{formatCurrency(p.total)}</Text>
          </View>
        ))}
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', gap: spacing.md },
  chips: { flexDirection: 'row', gap: spacing.sm },
  chart: { flexDirection: 'row', height: 180, gap: spacing.sm },
  barCol: { flex: 1, alignItems: 'center', gap: spacing.xs },
  barValue: { color: colors.textMuted, fontSize: 10 },
  barTrack: { flex: 1, width: '100%', justifyContent: 'flex-end' },
  bar: { width: '100%', backgroundColor: colors.primary, borderRadius: 6 },
  barLabel: { color: colors.textMuted, fontSize: 12, fontWeight: '600' },
  list: { gap: spacing.md },
  topRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  rank: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.surfaceAlt,
    color: colors.primary,
    textAlign: 'center',
    lineHeight: 26,
    fontWeight: '800',
    overflow: 'hidden',
  },
  topName: { color: colors.text, fontWeight: '600' },
  topMeta: { color: colors.textMuted, fontSize: 12 },
  topTotal: { color: colors.text, fontWeight: '700' },
  stack: { flexDirection: 'row', height: 12, borderRadius: 6, overflow: 'hidden', gap: 2 },
  dot: { width: 10, height: 10, borderRadius: 5 },
});
