import { Pressable, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, radius } from '../../utils/theme';
import { formatCurrency } from '../../utils/format';

/** Mosaico de producto en el punto de venta. qty > 0 muestra cuántos van en el pedido. */
export default function ProductTile({ product, emoji, qty = 0, onPress }) {
  const inOrder = qty > 0;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Agregar ${product.name}`}
      style={({ pressed }) => [styles.tile, inOrder && styles.tileActive, pressed && styles.pressed]}
    >
      {inOrder ? (
        <View style={styles.qtyBadge}>
          <Text style={styles.qtyText}>{qty}</Text>
        </View>
      ) : null}
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <View style={styles.bottom}>
        <Text style={styles.price}>{formatCurrency(product.price)}</Text>
        <View style={styles.addIcon}>
          <Ionicons name="add" size={16} color={colors.onPrimary} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tile: {
    width: '47%',
    flexGrow: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    padding: spacing.md,
    minHeight: 118,
    justifyContent: 'space-between',
  },
  tileActive: { borderColor: colors.primary },
  pressed: { opacity: 0.7, transform: [{ scale: 0.98 }] },
  emoji: { fontSize: 28 },
  name: { color: colors.text, fontWeight: '700', fontSize: 14, marginTop: spacing.xs },
  bottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: spacing.sm },
  price: { color: colors.primary, fontWeight: '800', fontSize: 15 },
  addIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBadge: {
    position: 'absolute',
    right: spacing.sm,
    top: spacing.sm,
    minWidth: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    zIndex: 1,
  },
  qtyText: { color: colors.onAccent, fontWeight: '800', fontSize: 13 },
});
