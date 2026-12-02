import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Button from '../Button';
import SupplyPicker from './SupplyPicker';
import { colors, spacing, radius } from '../../utils/theme';

/**
 * Editor de los insumos que consume un producto (1 unidad).
 * rows: [{ supplyId, qty: texto }]; errors: { [supplyId]: mensaje }; onChange(rows).
 */
export default function RecipeEditor({ rows, supplies, errors = {}, onChange }) {
  const [picking, setPicking] = useState(false);

  const setQty = (supplyId, qty) => onChange(rows.map((r) => (r.supplyId === supplyId ? { ...r, qty } : r)));
  const remove = (supplyId) => onChange(rows.filter((r) => r.supplyId !== supplyId));
  const add = (supply) => {
    onChange([...rows, { supplyId: supply.id, qty: '' }]);
    setPicking(false);
  };

  return (
    <View style={styles.container}>
      {rows.length === 0 && !picking ? (
        <Text style={styles.empty}>Este producto no descuenta nada del inventario.</Text>
      ) : null}

      {rows.map((r) => {
        const supply = supplies.find((s) => s.id === r.supplyId);
        if (!supply) return null;
        const error = errors[r.supplyId];
        return (
          <View key={r.supplyId} style={styles.rowWrap}>
            <View style={styles.row}>
              <Text style={styles.name} numberOfLines={2}>
                {supply.name}
              </Text>
              <View style={[styles.qtyBox, error && styles.qtyBoxError]}>
                <TextInput
                  value={r.qty}
                  onChangeText={(t) => setQty(r.supplyId, t)}
                  placeholder="0"
                  placeholderTextColor={colors.textDim}
                  keyboardType="decimal-pad"
                  style={styles.qtyInput}
                  accessibilityLabel={`Cantidad de ${supply.name}`}
                />
                <Text style={styles.unit}>{supply.unit}</Text>
              </View>
              <Pressable onPress={() => remove(r.supplyId)} hitSlop={8} accessibilityLabel={`Quitar ${supply.name}`}>
                <Ionicons name="close-circle" size={22} color={colors.textDim} />
              </Pressable>
            </View>
            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>
        );
      })}

      {picking ? (
        <View style={styles.picker}>
          <SupplyPicker supplies={supplies} exclude={rows.map((r) => r.supplyId)} onSelect={add} maxVisible={5} />
          <Button title="Cancelar" variant="ghost" size="sm" onPress={() => setPicking(false)} />
        </View>
      ) : (
        <Button title="Agregar insumo" icon="add" variant="outline" size="sm" onPress={() => setPicking(true)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  empty: { color: colors.textDim, fontStyle: 'italic', fontSize: 13 },
  rowWrap: { gap: 2 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },
  name: { flex: 1, color: colors.text, fontSize: 14 },
  qtyBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.surfaceAlt,
    paddingHorizontal: spacing.sm,
    gap: 4,
  },
  qtyBoxError: { borderColor: colors.danger },
  qtyInput: { width: 56, color: colors.text, fontSize: 15, paddingVertical: 6, textAlign: 'right' },
  unit: { color: colors.textMuted, fontSize: 13, minWidth: 24 },
  error: { color: colors.danger, fontSize: 12, fontWeight: '600', marginLeft: spacing.xs },
  picker: { gap: spacing.sm },
});
