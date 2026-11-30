import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenContainer, Header, FormField, Chip, Button, Card } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../utils/theme';
import { comingSoon } from '../utils/placeholder';

export default function SupplyFormScreen({ navigation, route }) {
  const { supplies, supplyUnits } = useApp();
  const insets = useSafeAreaInsets();
  const supply = supplies.find((s) => s.id === route.params?.supplyId);
  const editing = Boolean(supply);

  // Estado solo visual; todavía no se guarda nada.
  const [unit, setUnit] = useState(supply?.unit ?? 'kg');

  return (
    <ScreenContainer
      header={
        <Header
          title={editing ? 'Editar insumo' : 'Nuevo insumo'}
          subtitle={editing ? supply.name : 'Registra materia prima del inventario'}
          onBack={navigation.goBack}
        />
      }
      footer={
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
          {editing ? (
            <Button
              title="Eliminar"
              icon="trash-outline"
              variant="danger"
              style={styles.flex}
              onPress={() => comingSoon('Eliminar insumo')}
            />
          ) : null}
          <Button title="Guardar" icon="checkmark" style={styles.flex} onPress={navigation.goBack} />
        </View>
      }
    >
      <FormField label="Nombre del insumo" placeholder="Ej. Carne al pastor" defaultValue={supply?.name} />

      <Text style={styles.label}>Unidad de medida</Text>
      <View style={styles.chips}>
        {supplyUnits.map((u) => (
          <Chip key={u} label={u} selected={unit === u} onPress={() => setUnit(u)} />
        ))}
      </View>

      <View style={styles.row}>
        <FormField
          label={`Existencia (${unit})`}
          placeholder="0"
          keyboardType="decimal-pad"
          defaultValue={supply ? String(supply.stock) : ''}
          style={styles.flex}
        />
        <FormField
          label={`Mínimo (${unit})`}
          placeholder="0"
          keyboardType="decimal-pad"
          defaultValue={supply ? String(supply.minStock) : ''}
          style={styles.flex}
        />
      </View>

      <FormField
        label={`Costo por ${unit}`}
        placeholder="0.00"
        keyboardType="decimal-pad"
        defaultValue={supply ? String(supply.cost) : ''}
      />
      <FormField label="Proveedor" placeholder="Opcional" />

      {editing ? (
        <Card style={styles.quick}>
          <Text style={styles.quickTitle}>Ajuste rápido de existencia</Text>
          <View style={styles.row}>
            <Button title="Entrada" icon="add-circle-outline" variant="outline" size="sm" style={styles.flex} onPress={() => comingSoon('Registrar entrada')} />
            <Button title="Merma" icon="remove-circle-outline" variant="ghost" size="sm" style={styles.flex} onPress={() => comingSoon('Registrar merma')} />
          </View>
        </Card>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: { flexDirection: 'row', gap: spacing.md },
  label: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  quick: { gap: spacing.md },
  quickTitle: { color: colors.text, fontWeight: '700' },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
