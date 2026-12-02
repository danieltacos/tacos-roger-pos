export const formatCurrency = (value) =>
  `$${Number(value)
    .toFixed(2)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;

// Dinero abreviado para etiquetas pequeñas: 850 → "$850", 1250 → "$1.3k".
export const formatCompactCurrency = (value) => {
  if (value >= 1000) return `$${(value / 1000).toFixed(value >= 10000 ? 0 : 1)}k`;
  return `$${Math.round(value)}`;
};

const MONTHS =['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

export const formatDate = (iso) => {
  const d = new Date(iso);
  return `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

export const formatTime = (iso) => {
  const d = new Date(iso);
  const h = String(d.getHours()).padStart(2, '0');
  const m = String(d.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
};

// Fecha/hora local en formato ISO sin zona ("2026-12-02T21:05:00"), igual que los datos de ejemplo.
export const toLocalISO = (date = new Date()) => {
  const pad = (n) => String(n).padStart(2, '0');
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
  );
};

const WEEKDAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MONTHS_LONG = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

// "miércoles 2 de diciembre"
export const formatLongDate = (date = new Date()) =>
  `${WEEKDAYS[date.getDay()]} ${date.getDate()} de ${MONTHS_LONG[date.getMonth()]}`;

// Saludo según la hora del día.
export const greeting = (date = new Date()) => {
  const h = date.getHours();
  if (h >= 5 && h < 12) return 'Buenos días';
  if (h >= 12 && h < 19) return 'Buenas tardes';
  return 'Buenas noches';
};

// ¿La fecha (ISO local) es de hoy?
export const isToday = (iso, now = new Date()) => iso.slice(0, 10) === toLocalISO(now).slice(0, 10);

// Folio con ceros a la izquierda: 7 → "V-0007".
export const formatFolio = (n) => `V-${String(n).padStart(4, '0')}`;

// Total de la venta: usa el guardado al cobrar; si no existe, lo calcula.
export const saleTotal = (sale) =>
  sale.total ?? sale.items.reduce((sum, item) => sum + item.price * item.qty, 0);

export const cartTotal = (cart) => cart.reduce((sum, item) => sum + item.price * item.qty, 0);
