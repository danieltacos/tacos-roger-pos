export const paymentMethods = ['Efectivo', 'Tarjeta', 'Transferencia'];

export const sales = [
  {
    id: 'V-0128',
    date: '2026-11-29T21:42:00',
    payment: 'Efectivo',
    table: 'Mesa 3',
    status: 'Pagada',
    items: [
      { productId: 'p2', name: 'Taco de adobada', price: 17, qty: 6 },
      { productId: 'p9', name: 'Quesadilla con carne', price: 25, qty: 1 },
      { productId: 'p11', name: 'Agua de jamaica (litro)', price: 30, qty: 1 },
    ],
  },
  {
    id: 'V-0127',
    date: '2026-11-29T21:15:00',
    payment: 'Tarjeta',
    table: 'Para llevar',
    status: 'Pagada',
    items: [
      { productId: 'p1', name: 'Taco de bistec', price: 17, qty: 10 },
      { productId: 'p15', name: 'Orden de cebollitas', price: 20, qty: 1 },
    ],
  },
  {
    id: 'V-0126',
    date: '2026-11-29T20:50:00',
    payment: 'Efectivo',
    table: 'Mesa 1',
    status: 'Pagada',
    items: [
      { productId: 'p6', name: 'Taco de tripa', price: 19, qty: 4 },
      { productId: 'p13', name: 'Refresco 355 ml', price: 25, qty: 2 },
    ],
  },
  {
    id: 'V-0125',
    date: '2026-11-29T20:22:00',
    payment: 'Transferencia',
    table: 'Mesa 5',
    status: 'Cancelada',
    items: [{ productId: 'p8', name: 'Quesadilla', price: 17, qty: 3 }],
  },
  {
    id: 'V-0124',
    date: '2026-11-28T22:05:00',
    payment: 'Efectivo',
    table: 'Mesa 2',
    status: 'Pagada',
    items: [
      { productId: 'p2', name: 'Taco de adobada', price: 17, qty: 12 },
      { productId: 'p10', name: 'Agua de jamaica (medio litro)', price: 20, qty: 3 },
      { productId: 'p15', name: 'Orden de cebollitas', price: 20, qty: 1 },
    ],
  },
  {
    id: 'V-0123',
    date: '2026-11-28T21:30:00',
    payment: 'Tarjeta',
    table: 'Para llevar',
    status: 'Pagada',
    items: [
      { productId: 'p9', name: 'Quesadilla con carne', price: 25, qty: 2 },
      { productId: 'p5', name: 'Taco de cabeza', price: 17, qty: 5 },
      { productId: 'p14', name: 'Refresco 500 ml', price: 30, qty: 1 },
    ],
  },
];

// Carrito de ejemplo para la pantalla Vender.
export const sampleCart = [
  { productId: 'p1', name: 'Taco de bistec', price: 17, qty: 5 },
  { productId: 'p9', name: 'Quesadilla con carne', price: 25, qty: 1 },
  { productId: 'p11', name: 'Agua de jamaica (litro)', price: 30, qty: 1 },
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
  { name: 'Taco de adobada', qty: 482, total: 8194 },
  { name: 'Taco de bistec', qty: 315, total: 5355 },
  { name: 'Quesadilla con carne', qty: 140, total: 3500 },
  { name: 'Agua de jamaica (litro)', qty: 96, total: 2880 },
  { name: 'Taco de tripa', qty: 150, total: 2850 },
];
