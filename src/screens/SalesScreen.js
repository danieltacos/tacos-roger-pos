import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Chip, StatCard, SaleRow } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing } from '../utils/theme';
import { formatCurrency, saleTotal, isToday } from '../utils/format';

const FILTERS = ['Hoy', 'Todas'];

export default function SalesScreen({ navigation }) {
  const { sales } = useApp();
  const [filter, setFilter] = useState('Hoy');

  // Más reciente primero (las fechas ISO locales se ordenan como texto).
  const visible = sales
    .filter((s) => filter === 'Todas' || isToday(s.date))
    .sort((a, b) => b.date.localeCompare(a.date));

  const paid = visible.filter((s) => s.status === 'Pagada');
  const cancelled = visible.length - paid.length;
  const total = paid.reduce((sum, s) => sum + saleTotal(s), 0);

  return (
    <ScreenContainer
      header={
        <Header
          title="Ventas"
          subtitle={`${visible.length} ${visible.length === 1 ? 'ticket' : 'tickets'}${
            cancelled ? ` · ${cancelled} ${cancelled === 1 ? 'cancelado' : 'cancelados'}` : ''
          }`}
          actions={[
            { icon: 'stats-chart-outline', label: 'Reportes', onPress: () => navigation.navigate(ROUTES.REPORTS) },
          ]}
        />
      }
    >
      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>

      <View style={styles.row}>
        <StatCard
          icon="cash-outline"
          label={filter === 'Hoy' ? 'Total vendido hoy' : 'Total vendido'}
          value={formatCurrency(total)}
        />
        <StatCard icon="receipt-outline" label="Ventas pagadas" value={String(paid.length)} color={colors.success} />
      </View>

      {visible.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="receipt-outline" size={40} color={colors.textDim} />
          <Text style={styles.emptyText}>
            {filter === 'Hoy' ? 'Todavía no hay ventas hoy.' : 'Todavía no hay ventas registradas.'}
          </Text>
          <Text style={styles.emptyHint}>Las ventas cobradas en Vender aparecerán aquí.</Text>
        </View>
      ) : (
        visible.map((sale) => (
          <SaleRow
            key={sale.id}
            sale={sale}
            showDate={filter === 'Todas'}
            onPress={() => navigation.navigate(ROUTES.SALE_DETAIL, { saleId: sale.id })}
          />
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  chips: { flexDirection: 'row', gap: spacing.sm },
  empty: { alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.xxl },
  emptyText: { color: colors.text, fontWeight: '700', fontSize: 15 },
  emptyHint: { color: colors.textMuted, fontSize: 13, textAlign: 'center' },
});
