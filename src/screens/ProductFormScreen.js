import { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenContainer, Header, Card, FormField, Chip, Button } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../utils/theme';
import { comingSoon } from '../utils/placeholder';

export default function ProductFormScreen({ navigation, route }) {
  const { products, categories } = useApp();
  const insets = useSafeAreaInsets();
  const product = products.find((p) => p.id === route.params?.productId);
  const editing = Boolean(product);

  // Estado solo visual; todavía no se guarda nada.
  const [category, setCategory] = useState(product?.category ?? 'Tacos');
  const [available, setAvailable] = useState(product?.available ?? true);

  return (
    <ScreenContainer
      header={
        <Header
          title={editing ? 'Editar producto' : 'Nuevo producto'}
          subtitle={editing ? product.name : 'Agrega un platillo o bebida al menú'}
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
              onPress={() => comingSoon('Eliminar producto')}
            />
          ) : null}
          <Button title="Guardar" icon="checkmark" style={styles.flex} onPress={navigation.goBack} />
        </View>
      }
    >
      <Card style={styles.preview}>
        <Text style={styles.previewEmoji}>{product?.emoji ?? '🌮'}</Text>
        <Text style={styles.previewHint}>Toca para cambiar ícono</Text>
      </Card>

      <FormField label="Nombre" placeholder="Ej. Taco al pastor" defaultValue={product?.name} />
      <FormField
        label="Precio"
        placeholder="0.00"
        keyboardType="decimal-pad"
        defaultValue={product ? String(product.price) : ''}
        hint="Precio de venta con IVA incluido"
      />
      <FormField label="Descripción" placeholder="Opcional" multiline style={styles.multiline} />

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.chips}>
        {categories
          .filter((c) => c !== 'Todos')
          .map((c) => (
            <Chip key={c} label={c} selected={category === c} onPress={() => setCategory(c)} />
          ))}
      </View>

      <Card style={styles.switchRow}>
        <View style={styles.flex}>
          <Text style={styles.switchTitle}>Disponible</Text>
          <Text style={styles.switchHint}>Si está apagado aparece como agotado</Text>
        </View>
        <Switch
          value={available}
          onValueChange={setAvailable}
          trackColor={{ true: colors.primary, false: colors.surfaceAlt }}
          thumbColor="#FFF"
        />
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  preview: { alignItems: 'center', gap: spacing.xs },
  previewEmoji: { fontSize: 56 },
  previewHint: { color: colors.textMuted, fontSize: 12 },
  multiline: {},
  label: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  switchRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  switchTitle: { color: colors.text, fontWeight: '700' },
  switchHint: { color: colors.textMuted, fontSize: 12 },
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
