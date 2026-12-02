// Las ventas reales se guardan en AsyncStorage (ver src/context/AppContext.js).
// Aquí solo quedan catálogos y datos de ejemplo para Reportes.

export const paymentMethods = ['Efectivo', 'Tarjeta'];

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
