// Cálculos para el dashboard y reportes (funciones puras).
import { isToday, saleTotal } from './format';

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
