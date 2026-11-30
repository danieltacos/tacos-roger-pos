import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Card, StatCard, Badge } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency } from '../utils/format';

export default function InventoryScreen({ navigation }) {
  const { supplies } = useApp();
  const lowCount = supplies.filter((s) => s.stock < s.minStock).length;
  const value = supplies.reduce((sum, s) => sum + s.stock * s.cost, 0);

  return (
    <ScreenContainer
      header={
        <Header
          title="Inventario"
          subtitle={`${supplies.length} insumos registrados`}
          actions={[
            { icon: 'add', label: 'Nuevo insumo', onPress: () => navigation.navigate(ROUTES.SUPPLY_FORM) },
          ]}
        />
      }
    >
      <View style={styles.row}>
        <StatCard icon="wallet-outline" label="Valor en stock" value={formatCurrency(value)} />
        <StatCard icon="warning-outline" label="Stock bajo" value={String(lowCount)} color={colors.warning} />
      </View>

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.textDim} />
        <TextInput
          placeholder="Buscar insumo..."
          placeholderTextColor={colors.textDim}
          style={styles.searchInput}
        />
      </View>

      {supplies.map((s) => {
        const low = s.stock < s.minStock;
        const pct = Math.min(1, s.stock / (s.minStock * 2));
        const barColor = low ? colors.danger : pct < 0.75 ? colors.warning : colors.success;
        return (
          <Card
            key={s.id}
            accent={low ? colors.danger : undefined}
            onPress={() => navigation.navigate(ROUTES.SUPPLY_FORM, { supplyId: s.id })}
            style={styles.card}
          >
            <View style={styles.top}>
              <View style={styles.flex}>
                <Text style={styles.name}>{s.name}</Text>
                <Text style={styles.meta}>
                  Mínimo {s.minStock} {s.unit} · {formatCurrency(s.cost)}/{s.unit}
                </Text>
              </View>
              <View style={styles.stockWrap}>
                <Text style={[styles.stock, low && { color: colors.danger }]}>
                  {s.stock} <Text style={styles.unit}>{s.unit}</Text>
                </Text>
                {low ? <Badge label="Stock bajo" color={colors.danger} /> : null}
              </View>
            </View>
            <View style={styles.barTrack}>
              <View style={[styles.barFill, { width: `${pct * 100}%`, backgroundColor: barColor }]} />
            </View>
          </Card>
        );
      })}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  flex: { flex: 1 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  searchInput: { flex: 1, color: colors.text, paddingVertical: spacing.md, fontSize: 15 },
  card: { gap: spacing.md },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  name: { color: colors.text, fontWeight: '700', fontSize: 15 },
  meta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  stockWrap: { alignItems: 'flex-end', gap: 4 },
  stock: { color: colors.text, fontWeight: '800', fontSize: 18 },
  unit: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  barTrack: { height: 6, borderRadius: 3, backgroundColor: colors.surfaceAlt, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 3 },
});
