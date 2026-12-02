import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer, Header, FormField, Button, Card, SectionTitle, SupplyPicker } from '../components';
import { useApp } from '../context/AppContext';
import { colors, spacing } from '../utils/theme';
import { parseAmount, validateEntry } from '../utils/validation';
import { formatQty, isLowStock, round3 } from '../utils/inventory';
import { formatDate, formatTime } from '../utils/format';

export default function SupplyEntryScreen({ navigation, route }) {
  const { supplies, entries, addEntry } = useApp();
  const insets = useSafeAreaInsets();

  const [supplyId, setSupplyId] = useState(route.params?.supplyId ?? null);
  const [changing, setChanging] = useState(false);
  const [qty, setQty] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const supply = supplies.find((s) => s.id === supplyId);
  const amount = parseAmount(qty);
  const newStock = supply && amount > 0 ? round3(supply.stock + amount) : null;
  const recent = entries.filter((e) => !supplyId || e.supplyId === supplyId).slice(0, 5);

  const revalidate = (next) => {
    if (submitted) setErrors(validateEntry({ supplyId, qty, ...next }));
  };

  const handleSave = () => {
    setSubmitted(true);
    const found = validateEntry({ supplyId, qty });
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    addEntry({ supplyId, qty: amount, note: note.trim() });
    navigation.goBack();
  };

  return (
    <ScreenContainer
      header={<Header title="Entrada de mercancía" subtitle="Suma lo que llegó al inventario" onBack={navigation.goBack} />}
      footer={
        <View style={[styles.footer, { paddingBottom: insets.bottom + spacing.md }]}>
          <Button title="Registrar entrada" icon="checkmark" onPress={handleSave} />
        </View>
      }
    >
      <View style={styles.group}>
        <Text style={styles.label}>Insumo *</Text>
        {supply && !changing ? (
          <Card style={styles.selected}>
            <View style={styles.flex}>
              <Text style={styles.selectedName}>{supply.name}</Text>
              <Text style={[styles.entryMeta, isLowStock(supply) && { color: colors.danger }]}>
                Hay {formatQty(supply.stock, supply.unit)} · mínimo {formatQty(supply.minStock, supply.unit)}
              </Text>
            </View>
            <Button title="Cambiar" variant="ghost" size="sm" onPress={() => setChanging(true)} />
          </Card>
        ) : (
          <SupplyPicker
            supplies={supplies}
            selectedId={supplyId}
            onSelect={(s) => {
              setSupplyId(s.id);
              setChanging(false);
              revalidate({ supplyId: s.id });
            }}
          />
        )}
        {errors.supplyId ? <Text style={styles.error}>{errors.supplyId}</Text> : null}
      </View>

      <FormField
        label={`Cantidad que llegó${supply ? ` (${supply.unit})` : ''} *`}
        placeholder="0"
        keyboardType="decimal-pad"
        value={qty}
        onChangeText={(t) => {
          setQty(t);
          revalidate({ qty: t });
        }}
        error={errors.qty}
      />
      <FormField
        label="Nota (opcional)"
        placeholder="Ej. proveedor, número de factura"
        value={note}
        onChangeText={setNote}
        maxLength={120}
      />

      {supply ? (
        <Card style={styles.preview}>
          <View style={styles.previewCol}>
            <Text style={styles.previewLabel}>Actual</Text>
            <Text style={[styles.previewValue, isLowStock(supply) && { color: colors.danger }]}>
              {formatQty(supply.stock, supply.unit)}
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color={colors.textDim} />
          <View style={styles.previewCol}>
            <Text style={styles.previewLabel}>Después de la entrada</Text>
            <Text
              style={[
                styles.previewValue,
                { color: newStock == null ? colors.textDim : newStock < supply.minStock ? colors.danger : colors.success },
              ]}
            >
              {newStock == null ? '—' : formatQty(newStock, supply.unit)}
            </Text>
          </View>
        </Card>
      ) : null}

      {recent.length > 0 ? (
        <>
          <SectionTitle title={supply ? `Últimas entradas de ${supply.name}` : 'Últimas entradas'} />
          <Card style={styles.list}>
            {recent.map((e) => (
              <View key={e.id} style={styles.entryRow}>
                <View style={styles.flex}>
                  <Text style={styles.entryName}>{e.supplyName}</Text>
                  <Text style={styles.entryMeta}>
                    {formatDate(e.date)} · {formatTime(e.date)}
                    {e.note ? ` · ${e.note}` : ''}
                  </Text>
                </View>
                <Text style={styles.entryQty}>+{formatQty(e.qty, e.unit)}</Text>
              </View>
            ))}
          </Card>
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  group: { gap: spacing.xs },
  label: { color: colors.textMuted, fontSize: 13, fontWeight: '600' },
  error: { color: colors.danger, fontSize: 12, fontWeight: '600' },
  selected: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderColor: colors.primary },
  selectedName: { color: colors.text, fontWeight: '700', fontSize: 15 },
  preview: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  previewCol: { flex: 1, gap: 2 },
  previewLabel: { color: colors.textMuted, fontSize: 12 },
  previewValue: { color: colors.text, fontSize: 18, fontWeight: '800' },
  list: { gap: spacing.md },
  entryRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  entryName: { color: colors.text, fontWeight: '600' },
  entryMeta: { color: colors.textMuted, fontSize: 12 },
  entryQty: { color: colors.success, fontWeight: '800' },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.background,
  },
});
