import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { products as initialProducts, categories, productCategories, categoryEmoji } from '../data/products';
import { supplies, supplyUnits } from '../data/supplies';
import { sales, sampleCart, paymentMethods, weeklySales, topProducts } from '../data/sales';

// Estado global de la app.
// Productos: estado real en memoria (crear, editar, eliminar).
// El resto todavía son datos de ejemplo de solo lectura.
const AppContext = createContext(null);

const business = { name: 'Tacos el Roger', cashier: 'Roger', version: '1.0.0' };

const newId = () => `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export function AppProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);

  const addProduct = useCallback((data) => {
    const product = { ...data, id: newId() };
    setProducts((prev) => [...prev, product]);
    return product;
  }, []);

  const updateProduct = useCallback((id, data) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data, id } : p)));
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const value = useMemo(
    () => ({
      business,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      categories,
      productCategories,
      categoryEmoji,
      supplies,
      supplyUnits,
      sales,
      cart: sampleCart,
      paymentMethods,
      weeklySales,
      topProducts,
    }),
    [products, addProduct, updateProduct, deleteProduct],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}
