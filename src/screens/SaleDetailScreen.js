import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenContainer, Header, Card, Badge, Button, SectionTitle, statusColor } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../utils/theme';
import { formatCurrency, formatDate, formatTime, saleTotal } from '../utils/format';
import { comingSoon } from '../utils/dialogs';

function InfoRow({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export default function SaleDetailScreen({ navigation, route }) {
  const { sales } = useApp();
  const insets = useSafeAreaInsets();
  const sale = sales.find((s) => s.id === route.params?.saleId) ?? sales[0];
  const total = saleTotal(sale);
  const iva = total - total / 1.16; // precios con IVA incluido

  return (
    <ScreenContainer
      header={<Header title={`Venta ${sale.id}`} subtitle={sale.table} onBack={navigation.goBack} />}
      footer={
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
          <Button
            title="Reimprimir"
            icon="print-outline"
            variant="outline"
            style={styles.flex}
            onPress={() => comingSoon('Reimprimir ticket')}
          />
          <Button
            title="Cancelar"
            icon="close-circle-outline"
            variant="danger"
            style={styles.flex}
            disabled={sale.status === 'Cancelada'}
            onPress={() => comingSoon('Cancelar venta')}
          />
        </View>
      }
    >
      <Card style={styles.totalCard}>
        <Text style={styles.totalLabel}>Total</Text>
        <Text style={styles.totalValue}>{formatCurrency(total)}</Text>
        <Badge label={sale.status} color={statusColor(sale.status)} />
      </Card>

      <Card style={styles.infoCard}>
        <InfoRow label="Fecha" value={formatDate(sale.date)} />
        <InfoRow label="Hora" value={formatTime(sale.date)} />
        <InfoRow label="Servicio" value={sale.table} />
        <InfoRow label="Método de pago" value={sale.payment} />
        {sale.cashReceived != null ? (
          <>
            <InfoRow label="Pagó con" value={formatCurrency(sale.cashReceived)} />
            <InfoRow label="Cambio" value={formatCurrency(sale.change)} />
          </>
        ) : null}
        <InfoRow label="Atendió" value={sale.cashier ?? 'Roger'} />
      </Card>

      {sale.note ? (
        <Card accent={colors.accent} style={styles.noteCard}>
          <Text style={styles.noteLabel}>Nota</Text>
          <Text style={styles.noteText}>{sale.note}</Text>
        </Card>
      ) : null}

      <SectionTitle title="Productos" />
      <Card style={styles.infoCard}>
        {sale.items.map((item) => (
          <View key={item.productId} style={styles.itemRow}>
            <Text style={styles.qty}>{item.qty}×</Text>
            <View style={styles.flex}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemUnit}>{formatCurrency(item.price)} c/u</Text>
            </View>
            <Text style={styles.itemTotal}>{formatCurrency(item.price * item.qty)}</Text>
          </View>
        ))}
        <View style={styles.divider} />
        <InfoRow label="Subtotal" value={formatCurrency(total - iva)} />
        <InfoRow label="IVA (16%)" value={formatCurrency(iva)} />
        <View style={styles.infoRow}>
          <Text style={styles.grandLabel}>Total</Text>
          <Text style={styles.grandValue}>{formatCurrency(total)}</Text>
        </View>
      </Card>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  totalCard: { alignItems: 'center', gap: spacing.xs },
  totalLabel: { color: colors.textMuted, fontSize: 14 },
  totalValue: { color: colors.primary, fontSize: 36, fontWeight: '900' },
  infoCard: { gap: spacing.md },
  noteCard: { gap: spacing.xs },
  noteLabel: { color: colors.accent, fontSize: 13, fontWeight: '700' },
  noteText: { color: colors.text, fontSize: 15 },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between' },
  infoLabel: { color: colors.textMuted, fontSize: 14 },
  infoValue: { color: colors.text, fontSize: 14, fontWeight: '600' },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  qty: { color: colors.primary, fontWeight: '800', width: 30 },
  itemName: { color: colors.text, fontWeight: '600' },
  itemUnit: { color: colors.textMuted, fontSize: 12 },
  itemTotal: { color: colors.text, fontWeight: '700' },
  divider: { height: 1, backgroundColor: colors.border },
  grandLabel: { color: colors.text, fontSize: 16, fontWeight: '800' },
  grandValue: { color: colors.primary, fontSize: 16, fontWeight: '800' },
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
