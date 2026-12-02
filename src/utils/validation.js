// Convierte un texto de dinero a número ("17", "17.5", "17,5"). Devuelve NaN si no es válido.
export const parseAmount = (text) => {
  const clean = String(text ?? '').trim().replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(clean)) return NaN;
  return Number(clean);
};

export const parsePrice = parseAmount;

/**
 * Valida los datos del formulario de producto.
 * Devuelve un objeto con los errores por campo; vacío si todo está bien.
 */
export const validateProduct = ({ name, price }) => {
  const errors = {};
  if (!name || !name.trim()) {
    errors.name = 'El nombre es obligatorio.';
  }
  const value = parseAmount(price);
  if (String(price ?? '').trim() === '') {
    errors.price = 'El precio es obligatorio.';
  } else if (Number.isNaN(value)) {
    errors.price = 'Escribe un precio válido, por ejemplo 17 o 17.50.';
  } else if (value <= 0) {
    errors.price = 'El precio debe ser mayor a 0.';
  }
  return errors;
};

/**
 * Valida el pedido antes de cobrar.
 * order: { serviceType: 'Mesa' | 'Para llevar', tableNumber, paymentMethod, cashReceived }
 */
export const validateCheckout = ({ items, total, serviceType, tableNumber, paymentMethod, cashReceived }) => {
  const errors = {};
  if (items.length === 0) {
    errors.items = 'Agrega al menos un producto.';
  }
  if (serviceType === 'Mesa') {
    const table = String(tableNumber ?? '').trim();
    if (!table) {
      errors.table = 'Escribe el número de mesa.';
    } else if (!/^\d+$/.test(table) || Number(table) <= 0) {
      errors.table = 'El número de mesa debe ser un número entero mayor a 0.';
    }
  }
  if (paymentMethod === 'Efectivo') {
    const cash = parseAmount(cashReceived);
    if (String(cashReceived ?? '').trim() === '') {
      errors.cash = '¿Con cuánto paga el cliente?';
    } else if (Number.isNaN(cash)) {
      errors.cash = 'Escribe una cantidad válida.';
    } else if (cash < total) {
      errors.cash = 'El pago no alcanza para cubrir el total.';
    }
  }
  return errors;
};
