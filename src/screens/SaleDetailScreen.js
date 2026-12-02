import { View, Text, Platform, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ScreenContainer, Header, Badge, Button, statusColor } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency, formatDate, formatTime, saleTotal } from '../utils/format';
import { confirmAction } from '../utils/dialogs';

// Colores del "papel" del ticket.
// Blanco para que el ticket destaque sobre el fondo crema.
const paper = { bg: '#FFFFFF', ink: colors.text, muted: colors.textMuted, line: '#D8CCB8' };
const mono = Platform.select({ ios: 'Courier', android: 'monospace', default: 'monospace' });

function Dashed() {
  return <View style={styles.dashed} />;
}

function Line({ label, value, bold }) {
  return (
    <View style={styles.line}>
      <Text style={[styles.text, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.text, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

export default function SaleDetailScreen({ navigation, route }) {
  const { sales, cancelSale, business } = useApp();
  const insets = useSafeAreaInsets();
  const sale = sales.find((s) => s.id === route.params?.saleId);

  if (!sale) {
    return (
      <ScreenContainer header={<Header title="Venta no encontrada" onBack={navigation.goBack} />}>
        <Text style={styles.notFound}>Esta venta no existe.</Text>
      </ScreenContainer>
    );
  }

  const cancelled = sale.status === 'Cancelada';
  const total = saleTotal(sale);
  const iva = total - total / 1.16; // los precios ya incluyen IVA
  const count = sale.items.reduce((n, i) => n + i.qty, 0);

  const handleCancel = () => {
    confirmAction({
      title: `Cancelar venta ${sale.id}`,
      message: `La venta de ${formatCurrency(total)} quedará marcada como cancelada y ya no contará en el total vendido. Esta acción no se puede deshacer.`,
      confirmLabel: 'Cancelar venta',
      onConfirm: () => cancelSale(sale.id),
    });
  };

  return (
    <ScreenContainer
      header={
        <Header
          title={`Venta ${sale.id}`}
          subtitle={`${formatDate(sale.date)} · ${formatTime(sale.date)}`}
          onBack={navigation.goBack}
        />
      }
      footer={
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
          {cancelled ? (
            <Text style={styles.cancelledNote}>
              Cancelada{sale.cancelledAt ? ` el ${formatDate(sale.cancelledAt)} a las ${formatTime(sale.cancelledAt)}` : ''}
            </Text>
          ) : (
            <Button title="Cancelar venta" icon="close-circle-outline" variant="danger" onPress={handleCancel} />
          )}
        </View>
      }
    >
      <View style={styles.statusRow}>
        <Badge label={sale.status} color={statusColor(sale.status)} />
      </View>

      <View style={styles.ticket}>
        {cancelled ? (
          <View style={styles.stampWrap} pointerEvents="none">
            <Text style={styles.stamp}>CANCELADA</Text>
          </View>
        ) : null}

        <Text style={styles.business}>🌮 {business.name.toUpperCase()}</Text>
        <Text style={[styles.text, styles.center, styles.muted]}>Ticket de venta</Text>

        <Dashed />
        <Line label="Folio" value={sale.id} bold />
        <Line label="Fecha" value={formatDate(sale.date)} />
        <Line label="Hora" value={formatTime(sale.date)} />
        <Line label="Servicio" value={sale.table} />
        {sale.cashier ? <Line label="Atendió" value={sale.cashier} /> : null}
        <Dashed />

        <View style={styles.line}>
          <Text style={[styles.text, styles.muted, styles.colQty]}>CANT</Text>
          <Text style={[styles.text, styles.muted, styles.flex]}>PRODUCTO</Text>
          <Text style={[styles.text, styles.muted]}>IMPORTE</Text>
        </View>
        {sale.items.map((item) => (
          <View key={item.productId} style={styles.item}>
            <Text style={[styles.text, styles.colQty]}>{item.qty}</Text>
            <View style={styles.flex}>
              <Text style={styles.text}>{item.name}</Text>
              <Text style={[styles.text, styles.muted, styles.small]}>{formatCurrency(item.price)} c/u</Text>
            </View>
            <Text style={styles.text}>{formatCurrency(item.price * item.qty)}</Text>
          </View>
        ))}
        <Text style={[styles.text, styles.muted, styles.small]}>
          {count} {count === 1 ? 'artículo' : 'artículos'}
        </Text>
        <Dashed />

        <Line label="Subtotal" value={formatCurrency(total - iva)} />
        <Line label="IVA 16%" value={formatCurrency(iva)} />
        <View style={styles.totalLine}>
          <Text style={styles.totalText}>TOTAL</Text>
          <Text style={styles.totalText}>{formatCurrency(total)}</Text>
        </View>
        <Dashed />

        <Line label="Método de pago" value={sale.payment} />
        {sale.cashReceived != null ? (
          <>
            <Line label="Pagó con" value={formatCurrency(sale.cashReceived)} />
            <Line label="Cambio" value={formatCurrency(sale.change)} />
          </>
        ) : null}

        {sale.note ? (
          <>
            <Dashed />
            <Text style={[styles.text, styles.bold]}>Nota:</Text>
            <Text style={styles.text}>{sale.note}</Text>
          </>
        ) : null}

        <Dashed />
        <Text style={[styles.text, styles.center]}>¡Gracias por su preferencia!</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  notFound: { color: colors.textMuted, textAlign: 'center', marginTop: spacing.xl },
  statusRow: { alignItems: 'center' },
  ticket: {
    backgroundColor: paper.bg,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xl,
    gap: spacing.xs,
    overflow: 'hidden',
  },
  business: {
    fontFamily: mono,
    color: paper.ink,
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  text: { fontFamily: mono, color: paper.ink, fontSize: 14 },
  small: { fontSize: 12 },
  muted: { color: paper.muted },
  bold: { fontWeight: '800' },
  center: { textAlign: 'center' },
  dashed: {
    height: 1,
    borderWidth: 1,
    borderColor: paper.line,
    borderStyle: 'dashed',
    borderRadius: 1,
    marginVertical: spacing.sm,
  },
  line: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  item: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.sm, paddingVertical: 2 },
  colQty: { width: 36 },
  totalLine: { flexDirection: 'row', justifyContent: 'space-between', marginTop: spacing.xs },
  totalText: { fontFamily: mono, color: paper.ink, fontSize: 20, fontWeight: '900' },
  stampWrap: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  stamp: {
    color: colors.danger,
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: 4,
    borderWidth: 4,
    borderColor: colors.danger,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    transform: [{ rotate: '-18deg' }],
    opacity: 0.75,
  },
  cancelledNote: { color: colors.danger, textAlign: 'center', fontWeight: '700', paddingVertical: spacing.sm },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
