// Cálculos para el dashboard y reportes (funciones puras).
import { isToday, saleTotal, toLocalISO } from './format';

// "2026-12-02" de una fecha.
const dayKey = (date) => toLocalISO(date).slice(0, 10);

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

const addDays = (date, n) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + n);

export const PERIODS = {
  Hoy: { label: 'Hoy', description: 'Ventas de hoy' },
  Semana: { label: 'Semana', description: 'Últimos 7 días' },
  Mes: { label: 'Mes', description: 'Este mes' },
};

/** Primer día (inclusive) del periodo: Hoy, Semana (últimos 7 días) o Mes (mes en curso). */
export const periodStart = (period, now = new Date()) => {
  if (period === 'Semana') return addDays(startOfDay(now), -6);
  if (period === 'Mes') return new Date(now.getFullYear(), now.getMonth(), 1);
  return startOfDay(now);
};

/** Ventas pagadas dentro del periodo (desde su inicio hasta hoy). */
export const paidSalesInPeriod = (sales, period, now = new Date()) => {
  const from = dayKey(periodStart(period, now));
  const to = dayKey(now);
  return sales.filter((s) => {
    const day = s.date.slice(0, 10);
    return s.status === 'Pagada' && day >= from && day <= to;
  });
};

/** Total, número de ventas y ticket promedio. */
export const summarize = (paidSales) => {
  const total = paidSales.reduce((sum, s) => sum + saleTotal(s), 0);
  return { total, count: paidSales.length, average: paidSales.length ? total / paidSales.length : 0 };
};

const SHORT_DAYS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

/**
 * Total vendido por día en los últimos `days` días (incluye hoy), del más antiguo al más reciente.
 * Devuelve [{ key, label, dayNumber, total, count, isToday }].
 */
export const dailyTotals = (sales, days = 7, now = new Date()) => {
  const today = startOfDay(now);
  const rows = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = addDays(today, -i);
    rows.push({ key: dayKey(d), label: SHORT_DAYS[d.getDay()], dayNumber: d.getDate(), total: 0, count: 0, isToday: i === 0 });
  }
  const byKey = new Map(rows.map((r) => [r.key, r]));
  for (const s of sales) {
    if (s.status !== 'Pagada') continue;
    const row = byKey.get(s.date.slice(0, 10));
    if (row) {
      row.total += saleTotal(s);
      row.count += 1;
    }
  }
  return rows;
};

/** Total por método de pago, en el orden de `methods`. Devuelve [{ label, total, count }]. */
export const totalsByPayment = (paidSales, methods) =>
  methods.map((m) => {
    const list = paidSales.filter((s) => s.payment === m);
    return { label: m, total: list.reduce((sum, s) => sum + saleTotal(s), 0), count: list.length };
  });

/**
 * Total por categoría del menú (según la categoría actual de cada producto).
 * Los productos que ya no existen se agrupan en "Otros".
 * Devuelve [{ label, total, qty }] ordenado de mayor a menor.
 */
export const totalsByCategory = (paidSales, products, categories) => {
  const categoryOf = new Map(products.map((p) => [p.id, p.category]));
  const totals = new Map(categories.map((c) => [c, { label: c, total: 0, qty: 0 }]));
  for (const s of paidSales) {
    for (const item of s.items) {
      const cat = categoryOf.get(item.productId) ?? 'Otros';
      const row = totals.get(cat) ?? { label: cat, total: 0, qty: 0 };
      row.total += item.price * item.qty;
      row.qty += item.qty;
      totals.set(cat, row);
    }
  }
  return [...totals.values()].sort((a, b) => b.total - a.total);
};

/** Ventas pagadas (no canceladas) de hoy. */
export const paidSalesToday = (sales, now = new Date()) =>
  sales.filter((s) => s.status === 'Pagada' && isToday(s.date, now));

/**
 * Productos más vendidos en un conjunto de ventas, ordenados por unidades.
 * Devuelve [{ productId, name, qty, total }].
 */
export const rankProducts = (sales) => {
  const byProduct = new Map();
  for (const sale of sales) {
    for (const item of sale.items) {
      const row = byProduct.get(item.productId) ?? { productId: item.productId, name: item.name, qty: 0, total: 0 };
      row.qty += item.qty;
      row.total += item.price * item.qty;
      byProduct.set(item.productId, row);
    }
  }
  // Empate en unidades → el que más dinero dejó.
  return [...byProduct.values()].sort((a, b) => b.qty - a.qty || b.total - a.total);
};

/** Resumen del día: total vendido, número de ventas, ticket promedio y producto más vendido. */
export const todaySummary = (sales, now = new Date()) => {
  const paid = paidSalesToday(sales, now);
  const total = paid.reduce((sum, s) => sum + saleTotal(s), 0);
  return {
    total,
    count: paid.length,
    average: paid.length ? total / paid.length : 0,
    topProduct: rankProducts(paid)[0] ?? null,
  };
};

/** Las n ventas más recientes (cualquier estado). */
export const latestSales = (sales, n = 3) =>
  [...sales].sort((a, b) => b.date.localeCompare(a.date)).slice(0, n);
