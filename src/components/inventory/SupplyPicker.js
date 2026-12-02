import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../utils/theme';
import { formatQty, isLowStock } from '../../utils/inventory';

/**
 * Lista de insumos con buscador para elegir uno.
 * selectedId: el insumo marcado. exclude: ids que no se muestran.
 */
export default function SupplyPicker({ supplies, selectedId, onSelect, exclude = [], maxVisible = 6 }) {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const options = supplies
    .filter((s) => !exclude.includes(s.id))
    .filter((s) => !q || s.name.toLowerCase().includes(q));
  const visible = options.slice(0, q ? options.length : maxVisible);
  const hidden = options.length - visible.length;

  return (
    <View style={styles.container}>
      <View style={styles.search}>
        <Ionicons name="search" size={16} color={colors.textDim} />
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar insumo..."
          placeholderTextColor={colors.textDim}
          style={styles.searchInput}
        />
      </View>
      {visible.length === 0 ? (
        <Text style={styles.empty}>No hay insumos que coincidan.</Text>
      ) : (
        visible.map((s) => {
          const selected = s.id === selectedId;
          return (
            <Pressable
              key={s.id}
              onPress={() => onSelect(s)}
              style={({ pressed }) => [styles.option, selected && styles.optionSelected, pressed && { opacity: 0.7 }]}
              accessibilityRole="button"
              accessibilityLabel={`Elegir ${s.name}`}
            >
              <Ionicons
                name={selected ? 'radio-button-on' : 'radio-button-off'}
                size={18}
                color={selected ? colors.primary : colors.textDim}
              />
              <Text style={styles.optionName}>{s.name}</Text>
              <Text style={[styles.optionStock, isLowStock(s) && { color: colors.danger }]}>
                {formatQty(s.stock, s.unit)}
              </Text>
            </Pressable>
          );
        })
      )}
      {hidden > 0 ? <Text style={styles.more}>+{hidden} más… escribe para buscar</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
  },
  searchInput: { flex: 1, color: colors.text, paddingVertical: spacing.sm + 2, fontSize: 15 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionSelected: { borderColor: colors.primary },
  optionName: { flex: 1, color: colors.text, fontSize: 14 },
  optionStock: { color: colors.textMuted, fontSize: 13 },
  empty: { color: colors.textMuted, fontStyle: 'italic', paddingVertical: spacing.sm },
  more: { color: colors.textDim, fontSize: 12, textAlign: 'center' },
});
