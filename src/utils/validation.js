// Convierte un texto numérico a número ("17", "17.5", "17,5", ".03"). Devuelve NaN si no es válido.
export const parseAmount = (text) => {
  const clean = String(text ?? '').trim().replace(',', '.');
  if (!/^(\d+(\.\d+)?|\.\d+)$/.test(clean)) return NaN;
  return Number(clean);
};

export const parsePrice = parseAmount;

const isBlank = (text) => String(text ?? '').trim() === '';

/**
 * Valida una cantidad de texto.
 * allowZero: true para existencias/mínimos (>= 0); false para cantidades que deben ser > 0.
 * Devuelve el mensaje de error o null.
 */
const quantityError = (text, { allowZero, required = 'La cantidad es obligatoria.' }) => {
  if (isBlank(text)) return required;
  const value = parseAmount(text);
  if (Number.isNaN(value)) return 'Escribe un número válido, por ejemplo 2 o 0.5.';
  if (allowZero ? value < 0 : value <= 0) return allowZero ? 'No puede ser negativa.' : 'Debe ser mayor a 0.';
  return null;
};

/**
 * Valida los datos del formulario de producto.
 * recipe: [{ supplyId, qty: texto }]. Los errores de receta van en errors.recipe[supplyId].
 * Devuelve un objeto con los errores por campo; vacío si todo está bien.
 */
export const validateProduct = ({ name, price, recipe = [] }) => {
  const errors = validateProductBase({ name, price });
  const recipeErrors = {};
  for (const r of recipe) {
    const err = quantityError(r.qty, { allowZero: false, required: 'Escribe cuánto consume.' });
    if (err) recipeErrors[r.supplyId] = err;
  }
  if (Object.keys(recipeErrors).length > 0) errors.recipe = recipeErrors;
  return errors;
};

/** Valida el formulario de insumo. */
export const validateSupply = ({ name, stock, minStock }) => {
  const errors = {};
  if (isBlank(name)) errors.name = 'El nombre es obligatorio.';
  const stockErr = quantityError(stock, { allowZero: true, required: 'Escribe la cantidad actual.' });
  if (stockErr) errors.stock = stockErr;
  const minErr = quantityError(minStock, { allowZero: true, required: 'Escribe el stock mínimo.' });
  if (minErr) errors.minStock = minErr;
  return errors;
};

/** Valida una entrada de mercancía. */
export const validateEntry = ({ supplyId, qty }) => {
  const errors = {};
  if (!supplyId) errors.supplyId = 'Elige el insumo que llegó.';
  const qtyErr = quantityError(qty, { allowZero: false, required: '¿Cuánto llegó?' });
  if (qtyErr) errors.qty = qtyErr;
  return errors;
};

const validateProductBase = ({ name, price }) => {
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
