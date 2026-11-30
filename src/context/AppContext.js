import { createContext, useContext } from 'react';
import { products, categories } from '../data/products';
import { supplies, supplyUnits } from '../data/supplies';
import { sales, sampleCart, paymentMethods, weeklySales, topProducts } from '../data/sales';

// Por ahora el contexto solo expone los datos de ejemplo.
// Más adelante aquí vivirá el estado real (carrito, ventas, inventario).
const AppContext = createContext(null);

const value = {
  business: { name: 'Tacos el Roger', cashier: 'Roger', version: '1.0.0' },
  products,
  categories,
  supplies,
  supplyUnits,
  sales,
  cart: sampleCart,
  paymentMethods,
  weeklySales,
  topProducts,
};

export function AppProvider({ children }) {
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}
