import { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { ScreenContainer, Header, Chip, StatCard, SaleRow } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing } from '../utils/theme';
import { formatCurrency, saleTotal } from '../utils/format';

const FILTERS = ['Todas', 'Hoy', 'Ayer', 'Canceladas'];

export default function SalesScreen({ navigation }) {
  const { sales } = useApp();
  const [filter, setFilter] = useState('Todas');

  // Filtro simple sobre los datos de ejemplo (solo para la vista).
  const today = sales[0].date.slice(0, 10);
  const visible = sales.filter((s) => {
    if (filter === 'Hoy') return s.date.startsWith(today);
    if (filter === 'Ayer') return !s.date.startsWith(today);
    if (filter === 'Canceladas') return s.status === 'Cancelada';
    return true;
  });
  const paid = visible.filter((s) => s.status === 'Pagada');
  const total = paid.reduce((sum, s) => sum + saleTotal(s), 0);

  return (
    <ScreenContainer
      header={
        <Header
          title="Ventas"
          subtitle={`${visible.length} tickets`}
          actions={[
            { icon: 'stats-chart-outline', label: 'Reportes', onPress: () => navigation.navigate(ROUTES.REPORTS) },
          ]}
        />
      }
    >
      <View style={styles.row}>
        <StatCard icon="cash-outline" label="Total cobrado" value={formatCurrency(total)} />
        <StatCard icon="receipt-outline" label="Pagadas" value={String(paid.length)} color={colors.success} />
      </View>

      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Chip key={f} label={f} selected={filter === f} onPress={() => setFilter(f)} />
        ))}
      </View>

      {visible.map((sale) => (
        <SaleRow
          key={sale.id}
          sale={sale}
          showDate
          onPress={() => navigation.navigate(ROUTES.SALE_DETAIL, { saleId: sale.id })}
        />
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
});
