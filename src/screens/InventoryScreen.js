import { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, StatCard, Chip, Button, SupplyRow } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing, radius } from '../utils/theme';
import { isLowStock } from '../utils/inventory';

const FILTERS = ['Todos', 'Bajo mínimo'];

export default function InventoryScreen({ navigation }) {
  const { supplies } = useApp();
  const [filter, setFilter] = useState('Todos');
  const [query, setQuery] = useState('');

  const lowCount = supplies.filter(isLowStock).length;
  const q = query.trim().toLowerCase();
  const visible = supplies
    .filter((s) => filter === 'Todos' || isLowStock(s))
    .filter((s) => !q || s.name.toLowerCase().includes(q))
    // Primero los que están bajo el mínimo, luego por nombre.
    .sort((a, b) => Number(isLowStock(b)) - Number(isLowStock(a)) || a.name.localeCompare(b.name, 'es'));

  const openEntry = (supplyId) => navigation.navigate(ROUTES.SUPPLY_ENTRY, supplyId ? { supplyId } : undefined);

  return (
    <ScreenContainer
      header={
        <Header
          title="Inventario"
          subtitle={`${supplies.length} insumos`}
          actions={[{ icon: 'add', label: 'Nuevo insumo', onPress: () => navigation.navigate(ROUTES.SUPPLY_FORM) }]}
        />
      }
    >
      <View style={styles.row}>
        <StatCard icon="cube-outline" label="Insumos" value={String(supplies.length)} />
        <StatCard
          icon="warning-outline"
          label="Bajo mínimo"
          value={String(lowCount)}
          color={lowCount > 0 ? colors.danger : colors.success}
        />
      </View>

      <Button title="Registrar entrada de mercancía" icon="arrow-down-circle-outline" variant="outline" onPress={() => openEntry()} />

      <View style={styles.search}>
        <Ionicons name="search" size={18} color={colors.textDim} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar insumo..."
          placeholderTextColor={colors.textDim}
          style={styles.searchInput}
        />
      </View>

      <View style={styles.chips}>
        {FILTERS.map((f) => (
          <Chip
            key={f}
            label={f === 'Bajo mínimo' ? `${f} (${lowCount})` : f}
            selected={filter === f}
            onPress={() => setFilter(f)}
          />
        ))}
      </View>

      {visible.length === 0 ? (
        <Text style={styles.empty}>
          {filter === 'Bajo mínimo' && !q ? '¡Todo en orden! Ningún insumo está bajo el mínimo.' : 'No hay insumos que coincidan.'}
        </Text>
      ) : (
        visible.map((s) => (
          <SupplyRow
            key={s.id}
            supply={s}
            onPress={() => navigation.navigate(ROUTES.SUPPLY_FORM, { supplyId: s.id })}
            onAddEntry={() => openEntry(s.id)}
          />
        ))
      )}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.md },
  chips: { flexDirection: 'row', gap: spacing.sm },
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
  empty: { color: colors.textMuted, textAlign: 'center', paddingVertical: spacing.xl },
});
