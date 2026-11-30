// Convierte el texto del precio a número ("17", "17.5", "17,5"). Devuelve NaN si no es válido.
export const parsePrice = (text) => {
  const clean = String(text ?? '').trim().replace(',', '.');
  if (!/^\d+(\.\d+)?$/.test(clean)) return NaN;
  return Number(clean);
};

/**
 * Valida los datos del formulario de producto.
 * Devuelve un objeto con los errores por campo; vacío si todo está bien.
 */
export const validateProduct = ({ name, price }) => {
  const errors = {};
  if (!name || !name.trim()) {
    errors.name = 'El nombre es obligatorio.';
  }
  const value = parsePrice(price);
  if (String(price ?? '').trim() === '') {
    errors.price = 'El precio es obligatorio.';
  } else if (Number.isNaN(value)) {
    errors.price = 'Escribe un precio válido, por ejemplo 17 o 17.50.';
  } else if (value <= 0) {
    errors.price = 'El precio debe ser mayor a 0.';
  }
  return errors;
};
