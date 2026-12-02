import { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenContainer, Header, Card, FormField, Chip, Button, RecipeEditor } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../utils/theme';
import { formatCurrency } from '../utils/format';
import { validateProduct, parsePrice, parseAmount } from '../utils/validation';
import { confirmAction } from '../utils/dialogs';

export default function ProductFormScreen({ navigation, route }) {
  const { products, supplies, productCategories, categoryEmoji, addProduct, updateProduct, deleteProduct } = useApp();
  const insets = useSafeAreaInsets();
  const productId = route.params?.productId;
  const product = products.find((p) => p.id === productId);
  const editing = Boolean(productId);

  const [name, setName] = useState(product?.name ?? '');
  const [price, setPrice] = useState(product ? String(product.price) : '');
  const [category, setCategory] = useState(product?.category ?? route.params?.category ?? productCategories[0]);
  const [available, setAvailable] = useState(product?.available ?? true);
  // Receta en texto para poder editar las cantidades; se ignoran insumos que ya no existen.
  const [recipe, setRecipe] = useState(() =>
    (product?.recipe ?? [])
      .filter((r) => supplies.some((s) => s.id === r.supplyId))
      .map((r) => ({ supplyId: r.supplyId, qty: String(r.qty) })),
  );
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Después del primer intento de guardar, revalida mientras el usuario escribe.
  const revalidate = (next) => {
    if (submitted) setErrors(validateProduct({ name, price, recipe, ...next }));
  };

  const handleSave = () => {
    setSubmitted(true);
    const found = validateProduct({ name, price, recipe });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const data = {
      name: name.trim(),
      price: parsePrice(price),
      category,
      available,
      recipe: recipe.map((r) => ({ supplyId: r.supplyId, qty: parseAmount(r.qty) })),
    };
    if (editing) {
      updateProduct(productId, data);
    } else {
      addProduct(data);
    }
    navigation.goBack();
  };

  const handleDelete = () => {
    confirmAction({
      title: 'Eliminar producto',
      message: `¿Seguro que quieres eliminar "${product.name}" del menú? Esta acción no se puede deshacer.`,
      onConfirm: () => {
        deleteProduct(productId);
        navigation.goBack();
      },
    });
  };

  // El producto se eliminó mientras esta pantalla estaba abierta.
  if (editing && !product) {
    return (
      <ScreenContainer header={<Header title="Producto no encontrado" onBack={navigation.goBack} />}>
        <Text style={styles.empty}>Este producto ya no existe en el menú.</Text>
      </ScreenContainer>
    );
  }

  const previewPrice = parsePrice(price);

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
            <Button title="Eliminar" icon="trash-outline" variant="danger" style={styles.flex} onPress={handleDelete} />
          ) : null}
          <Button
            title={editing ? 'Guardar' : 'Agregar'}
            icon="checkmark"
            style={styles.flex}
            onPress={handleSave}
          />
        </View>
      }
    >
      <Card style={styles.preview}>
        <Text style={styles.previewEmoji}>{categoryEmoji[category]}</Text>
        <View style={styles.flex}>
          <Text style={styles.previewName} numberOfLines={2}>
            {name.trim() || 'Nombre del producto'}
          </Text>
          <Text style={styles.previewMeta}>
            {category} · {available ? 'Disponible' : 'Agotado'}
          </Text>
        </View>
        <Text style={styles.previewPrice}>
          {previewPrice > 0 ? formatCurrency(previewPrice) : '$—'}
        </Text>
      </Card>

      <FormField
        label="Nombre *"
        placeholder="Ej. Taco de bistec"
        value={name}
        onChangeText={(text) => {
          setName(text);
          revalidate({ name: text });
        }}
        error={errors.name}
        autoCapitalize="sentences"
        returnKeyType="next"
      />

      <View style={styles.group}>
        <Text style={styles.label}>Categoría</Text>
        <View style={styles.chips}>
          {productCategories.map((c) => (
            <Chip key={c} label={`${categoryEmoji[c]} ${c}`} selected={category === c} onPress={() => setCategory(c)} />
          ))}
        </View>
      </View>

      <FormField
        label="Precio *"
        placeholder="0.00"
        keyboardType="decimal-pad"
        value={price}
        onChangeText={(text) => {
          setPrice(text);
          revalidate({ price: text });
        }}
        error={errors.price}
        hint="Precio de venta en pesos, con IVA incluido"
      />

      <Card style={styles.switchRow}>
        <View style={styles.flex}>
          <Text style={styles.switchTitle}>Disponible</Text>
          <Text style={styles.switchHint}>
            {available ? 'Se puede vender' : 'Aparece como agotado y no se puede vender'}
          </Text>
        </View>
        <Switch
          value={available}
          onValueChange={setAvailable}
          trackColor={{ true: colors.primary, false: colors.surfaceAlt }}
          thumbColor="#FFF"
          activeThumbColor="#FFF" // solo web
        />
      </Card>

      <View style={styles.group}>
        <Text style={styles.sectionTitle}>Insumos que consume</Text>
        <Text style={styles.sectionHint}>
          Cuánto se descuenta del inventario por cada unidad vendida. Ej. 1 taco = 2 tortillas + 0.03 kg de carne.
        </Text>
        <RecipeEditor
          rows={recipe}
          supplies={supplies}
          errors={errors.recipe}
          onChange={(rows) => {
            setRecipe(rows);
            revalidate({ recipe: rows });
          }}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  empty: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
  preview: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  previewEmoji: { fontSize: 40 },
  previewName: { color: colors.text, fontWeight: '800', fontSize: 16 },
  previewMeta: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  previewPrice: { color: colors.primary, fontWeight: '900', fontSize: 18 },
  group: { gap: spacing.xs },
  label: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  sectionTitle: { color: colors.text, fontSize: 16, fontWeight: '800', marginTop: spacing.sm },
  sectionHint: { color: colors.textMuted, fontSize: 12, marginBottom: spacing.xs },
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
