import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, Card, Badge, SectionTitle } from '../components';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../navigation/routes';
import { colors, spacing } from '../utils/theme';
import { formatCurrency } from '../utils/format';

export default function MenuScreen({ navigation }) {
  const { products, categories } = useApp();
  const groups = categories.filter((c) => c !== 'Todos');

  return (
    <ScreenContainer
      header={
        <Header
          title="Menú"
          subtitle={`${products.length} productos`}
          actions={[
            { icon: 'add', label: 'Nuevo producto', onPress: () => navigation.navigate(ROUTES.PRODUCT_FORM) },
          ]}
        />
      }
    >
      {groups.map((group) => (
        <View key={group} style={styles.group}>
          <SectionTitle title={group} />
          {products
            .filter((p) => p.category === group)
            .map((p) => (
              <Card
                key={p.id}
                onPress={() => navigation.navigate(ROUTES.PRODUCT_FORM, { productId: p.id })}
                style={[styles.card, !p.available && styles.unavailable]}
              >
                <View style={styles.emojiWrap}>
                  <Text style={styles.emoji}>{p.emoji}</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.name}>{p.name}</Text>
                  {p.available ? (
                    <Badge label="Disponible" color={colors.success} />
                  ) : (
                    <Badge label="Agotado" color={colors.danger} />
                  )}
                </View>
                <Text style={styles.price}>{formatCurrency(p.price)}</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textDim} />
              </Card>
            ))}
        </View>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  group: { gap: spacing.sm },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: spacing.md },
  unavailable: { opacity: 0.55 },
  emojiWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: { fontSize: 22 },
  info: { flex: 1, gap: 4 },
  name: { color: colors.text, fontWeight: '700', fontSize: 15 },
  price: { color: colors.primary, fontWeight: '800', fontSize: 16 },
});
