import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenContainer, Header, FormField, Chip, Button, Card } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing } from '../utils/theme';
import { parseAmount, validateSupply } from '../utils/validation';
import { formatQty } from '../utils/inventory';
import { confirmAction } from '../utils/dialogs';

export default function SupplyFormScreen({ navigation, route }) {
  const { supplies, products, supplyUnits, unitLabels, addSupply, updateSupply, deleteSupply } = useApp();
  const insets = useSafeAreaInsets();
  const supplyId = route.params?.supplyId;
  const supply = supplies.find((s) => s.id === supplyId);
  const editing = Boolean(supplyId);

  const [name, setName] = useState(supply?.name ?? '');
  const [unit, setUnit] = useState(supply?.unit ?? 'kg');
  const [stock, setStock] = useState(supply ? String(supply.stock) : '');
  const [minStock, setMinStock] = useState(supply ? String(supply.minStock) : '');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Productos del menú que usan este insumo.
  const usedBy = products.filter((p) => p.recipe?.some((r) => r.supplyId === supplyId));

  const revalidate = (next) => {
    if (submitted) setErrors(validateSupply({ name, stock, minStock, ...next }));
  };

  const handleSave = () => {
    setSubmitted(true);
    const found = validateSupply({ name, stock, minStock });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const data = { name: name.trim(), unit, stock: parseAmount(stock), minStock: parseAmount(minStock) };
    if (editing) updateSupply(supplyId, data);
    else addSupply(data);
    navigation.goBack();
  };

  const handleDelete = () => {
    const extra = usedBy.length
      ? ` También se quitará de la receta de ${usedBy.length} ${usedBy.length === 1 ? 'producto' : 'productos'}.`
      : '';
    confirmAction({
      title: 'Eliminar insumo',
      message: `¿Seguro que quieres eliminar "${supply.name}"?${extra} Esta acción no se puede deshacer.`,
      onConfirm: () => {
        deleteSupply(supplyId);
        navigation.goBack();
      },
    });
  };

  if (editing && !supply) {
    return (
      <ScreenContainer header={<Header title="Insumo no encontrado" onBack={navigation.goBack} />}>
        <Text style={styles.empty}>Este insumo ya no existe.</Text>
      </ScreenContainer>
    );
  }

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
            <Button title="Eliminar" icon="trash-outline" variant="danger" style={styles.flex} onPress={handleDelete} />
          ) : null}
          <Button title={editing ? 'Guardar' : 'Agregar'} icon="checkmark" style={styles.flex} onPress={handleSave} />
        </View>
      }
    >
      <FormField
        label="Nombre *"
        placeholder="Ej. Tortillas de maíz"
        value={name}
        onChangeText={(t) => {
          setName(t);
          revalidate({ name: t });
        }}
        error={errors.name}
      />

      <View style={styles.group}>
        <Text style={styles.label}>Unidad de medida</Text>
        <View style={styles.chips}>
          {supplyUnits.map((u) => (
            <Chip key={u} label={`${unitLabels[u]} (${u})`} selected={unit === u} onPress={() => setUnit(u)} />
          ))}
        </View>
      </View>

      <View style={styles.row}>
        <FormField
          label={`Cantidad actual (${unit}) *`}
          placeholder="0"
          keyboardType="decimal-pad"
          value={stock}
          onChangeText={(t) => {
            setStock(t);
            revalidate({ stock: t });
          }}
          error={errors.stock}
          style={styles.flex}
        />
        <FormField
          label={`Stock mínimo (${unit}) *`}
          placeholder="0"
          keyboardType="decimal-pad"
          value={minStock}
          onChangeText={(t) => {
            setMinStock(t);
            revalidate({ minStock: t });
          }}
          error={errors.minStock}
          style={styles.flex}
        />
      </View>
      <Text style={styles.hint}>Si la cantidad queda por debajo del mínimo, el insumo se marca en rojo.</Text>

      {editing ? (
        <>
          <Button
            title="Registrar entrada de mercancía"
            icon="arrow-down-circle-outline"
            variant="outline"
            onPress={() => navigation.navigate(ROUTES.SUPPLY_ENTRY, { supplyId })}
          />
          <Card style={styles.usedBy}>
            <Text style={styles.usedTitle}>Lo usan {usedBy.length} productos del menú</Text>
            {usedBy.length === 0 ? (
              <Text style={styles.hint}>Asígnalo desde el formulario de un producto en la pestaña Menú.</Text>
            ) : (
              usedBy.map((p) => {
                const r = p.recipe.find((x) => x.supplyId === supplyId);
                return (
                  <View key={p.id} style={styles.usedRow}>
                    <Text style={styles.usedName}>{p.name}</Text>
                    <Text style={styles.usedQty}>{formatQty(r.qty, supply.unit)} c/u</Text>
                  </View>
                );
              })
            )}
          </Card>
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
  group: { gap: spacing.xs },
  row: { flexDirection: 'row', gap: spacing.md, alignItems: 'flex-start' },
  label: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  hint: { color: colors.textDim, fontSize: 12 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  usedBy: { gap: spacing.sm },
  usedTitle: { color: colors.text, fontWeight: '700' },
  usedRow: { flexDirection: 'row', justifyContent: 'space-between' },
  usedName: { color: colors.text },
  usedQty: { color: colors.textMuted },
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
