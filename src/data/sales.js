export const paymentMethods = ['Efectivo', 'Tarjeta', 'Transferencia'];

export const sales = [
  {
    id: 'V-0128',
    date: '2026-11-29T21:42:00',
    payment: 'Efectivo',
    table: 'Mesa 3',
    status: 'Pagada',
    items: [
      { productId: 'p1', name: 'Taco al pastor', price: 18, qty: 6 },
      { productId: 'p5', name: 'Gringa', price: 55, qty: 1 },
      { productId: 'p8', name: 'Agua de horchata', price: 25, qty: 2 },
    ],
  },
  {
    id: 'V-0127',
    date: '2026-11-29T21:15:00',
    payment: 'Tarjeta',
    table: 'Para llevar',
    status: 'Pagada',
    items: [
      { productId: 'p2', name: 'Taco de asada', price: 22, qty: 10 },
      { productId: 'p12', name: 'Guacamole', price: 35, qty: 1 },
    ],
  },
  {
    id: 'V-0126',
    date: '2026-11-29T20:50:00',
    payment: 'Efectivo',
    table: 'Mesa 1',
    status: 'Pagada',
    items: [
      { productId: 'p3', name: 'Taco de suadero', price: 20, qty: 4 },
      { productId: 'p10', name: 'Refresco', price: 28, qty: 2 },
    ],
  },
  {
    id: 'V-0125',
    date: '2026-11-29T20:22:00',
    payment: 'Transferencia',
    table: 'Mesa 5',
    status: 'Cancelada',
    items: [{ productId: 'p6', name: 'Volcán', price: 35, qty: 3 }],
  },
  {
    id: 'V-0124',
    date: '2026-11-28T22:05:00',
    payment: 'Efectivo',
    table: 'Mesa 2',
    status: 'Pagada',
    items: [
      { productId: 'p1', name: 'Taco al pastor', price: 18, qty: 12 },
      { productId: 'p9', name: 'Agua de jamaica', price: 25, qty: 3 },
      { productId: 'p11', name: 'Orden de cebollitas', price: 30, qty: 1 },
    ],
  },
  {
    id: 'V-0123',
    date: '2026-11-28T21:30:00',
    payment: 'Tarjeta',
    table: 'Para llevar',
    status: 'Pagada',
    items: [
      { productId: 'p7', name: 'Quesadilla', price: 40, qty: 2 },
      { productId: 'p2', name: 'Taco de asada', price: 22, qty: 5 },
    ],
  },
];

// Carrito de ejemplo para la pantalla Vender.
export const sampleCart = [
  { productId: 'p1', name: 'Taco al pastor', price: 18, qty: 5 },
  { productId: 'p5', name: 'Gringa', price: 55, qty: 1 },
  { productId: 'p9', name: 'Agua de jamaica', price: 25, qty: 2 },
];

// Datos de ejemplo para Reportes.
export const weeklySales = [
  { day: 'Lun', total: 3250 },
  { day: 'Mar', total: 2980 },
  { day: 'Mié', total: 3620 },
  { day: 'Jue', total: 4100 },
  { day: 'Vie', total: 5870 },
  { day: 'Sáb', total: 6940 },
  { day: 'Dom', total: 5210 },
];

export const topProducts = [
  { name: 'Taco al pastor', qty: 482, total: 8676 },
  { name: 'Taco de asada', qty: 315, total: 6930 },
  { name: 'Gringa', qty: 96, total: 5280 },
  { name: 'Agua de horchata', qty: 140, total: 3500 },
  { name: 'Taco de suadero', qty: 150, total: 3000 },
];
