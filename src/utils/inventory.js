// Lógica de inventario (funciones puras, sin estado).

// Redondea a 3 decimales para evitar errores de punto flotante (0.03 * 3 = 0.09000000000000001).
export const round3 = (n) => Math.round(n * 1000) / 1000;

// Muestra una cantidad sin ceros de más: 2 → "2", 0.030 → "0.03".
export const formatQty = (qty, unit) => `${round3(qty).toLocaleString('es-MX', { maximumFractionDigits: 3 })} ${unit}`;

export const isLowStock = (supply) => supply.stock < supply.minStock;

/**
 * Cuánto de cada insumo consume un pedido.
 * items: [{ productId, qty }], products: lista con recipe.
 * Devuelve [{ supplyId, qty }] agrupado por insumo.
 */
export const computeConsumption = (items, products) => {
  const totals = new Map();
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    for (const r of product?.recipe ?? []) {
      totals.set(r.supplyId, (totals.get(r.supplyId) ?? 0) + r.qty * item.qty);
    }
  }
  return [...totals].map(([supplyId, qty]) => ({ supplyId, qty: round3(qty) }));
};

/**
 * Aplica un consumo al inventario.
 * sign = -1 descuenta (venta), +1 regresa (cancelación).
 * El stock nunca queda por debajo de 0.
 */
export const applyConsumption = (supplies, consumption, sign = -1) => {
  if (consumption.length === 0) return supplies;
  const bySupply = new Map(consumption.map((c) => [c.supplyId, c.qty]));
  return supplies.map((s) =>
    bySupply.has(s.id) ? { ...s, stock: Math.max(0, round3(s.stock + sign * bySupply.get(s.id))) } : s,
  );
};

/** Insumos que no alcanzan para el consumo: [{ supply, needed }]. */
export const findShortages = (supplies, consumption) =>
  consumption
    .map((c) => ({ supply: supplies.find((s) => s.id === c.supplyId), needed: c.qty }))
    .filter(({ supply, needed }) => supply && supply.stock < needed);
