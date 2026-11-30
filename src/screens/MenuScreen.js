import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Card, Badge } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency } from '../utils/format';

function CategoryHeader({ category, emoji, count, onAdd }) {
  return (
    <View style={styles.groupHeader}>
      <Text style={styles.groupEmoji}>{emoji}</Text>
      <Text style={styles.groupTitle}>{category}</Text>
      <View style={styles.countPill}>
        <Text style={styles.countText}>{count}</Text>
      </View>
      <View style={styles.flex} />
      <Pressable onPress={onAdd} hitSlop={8} style={styles.addButton} accessibilityLabel={`Agregar a ${category}`}>
        <Ionicons name="add" size={18} color={colors.primary} />
      </Pressable>
    </View>
  );
}

function ProductRow({ product, onPress }) {
  return (
    <Card onPress={onPress} style={[styles.card, !product.available && styles.unavailable]}>
      <View style={styles.info}>
        <Text style={styles.name}>{product.name}</Text>
        {product.available ? (
          <Badge label="Disponible" color={colors.success} />
        ) : (
          <Badge label="Agotado" color={colors.danger} />
        )}
      </View>
      <Text style={styles.price}>{formatCurrency(product.price)}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
    </Card>
  );
}

export default function MenuScreen({ navigation }) {
  const { products, productCategories, categoryEmoji } = useApp();
  const available = products.filter((p) => p.available).length;

  const openForm = (params) => navigation.navigate(ROUTES.PRODUCT_FORM, params);

  return (
    <ScreenContainer
      header={
        <Header
          title="Menú"
          subtitle={`${products.length} productos · ${available} disponibles`}
          actions={[{ icon: 'add', label: 'Nuevo producto', onPress: () => openForm() }]}
        />
      }
    >
      {productCategories.map((category) => {
        const items = products.filter((p) => p.category === category);
        return (
          <View key={category} style={styles.group}>
            <CategoryHeader
              category={category}
              emoji={categoryEmoji[category]}
              count={items.length}
              onAdd={() => openForm({ category })}
            />
            {items.length === 0 ? (
              <Text style={styles.empty}>Sin productos en esta categoría.</Text>
            ) : (
              items.map((p) => (
                <ProductRow key={p.id} product={p} onPress={() => openForm({ productId: p.id })} />
              ))
            )}
          </View>
        );
      })}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  group: { gap: spacing.sm, marginBottom: spacing.sm },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginTop: spacing.sm },
  groupEmoji: { fontSize: 20 },
  groupTitle: { color: colors.text, fontSize: 18, fontWeight: '800' },
  countPill: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.sm,
    paddingVertical: 1,
  },
  countText: { color: colors.textMuted, fontSize: 12, fontWeight: '700' },
  addButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: { color: colors.textDim, fontStyle: 'italic', paddingVertical: spacing.sm },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  unavailable: { opacity: 0.55 },
  info: { flex: 1, gap: 4 },
  name: { color: colors.text, fontWeight: '700', fontSize: 15 },
  price: { color: colors.primary, fontWeight: '800', fontSize: 16 },
});
