import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { products as initialProducts, categories, productCategories, categoryEmoji } from '../data/products';
import { supplies, supplyUnits } from '../data/supplies';
import { sales as initialSales, paymentMethods, weeklySales, topProducts } from '../data/sales';
import { toLocalISO } from '../utils/format';

// Estado global de la app (en memoria; se reinicia al cerrar la app).
// - Productos: crear, editar, eliminar.
// - Pedido actual (cart): agregar, cambiar cantidades, quitar, vaciar.
// - Ventas: registrar una venta al cobrar.
// Insumos y reportes todavía son datos de ejemplo de solo lectura.
const AppContext = createContext(null);

const business = { name: 'Tacos el Roger', cashier: 'Roger', version: '1.0.0' };

const newId = () => `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// Siguiente folio de venta: V-0129, V-0130...
const nextSaleId = (sales) => {
  const max = sales.reduce((m, s) => Math.max(m, Number(s.id.replace(/\D/g, '')) || 0), 0);
  return `V-${String(max + 1).padStart(4, '0')}`;
};

export function AppProvider({ children }) {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [sales, setSales] = useState(initialSales);

  // ---- Productos ----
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

  // ---- Pedido actual ----
  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id);
      if (existing) {
        return prev.map((i) => (i.productId === product.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { productId: product.id, name: product.name, price: product.price, qty: 1 }];
    });
  }, []);

  // Suma o resta unidades; si la cantidad llega a 0 se quita del pedido.
  const changeQty = useCallback((productId, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.productId === productId ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  // ---- Ventas ----
  // Registra la venta y la pone al inicio de la lista. Devuelve la venta creada.
  // Se calcula fuera del updater para que el folio sea el mismo que se devuelve.
  const addSale = useCallback(
    (data) => {
      const sale = {
        ...data,
        id: nextSaleId(sales),
        date: toLocalISO(),
        status: 'Pagada',
      };
      setSales((prev) => [sale, ...prev]);
      return sale;
    },
    [sales],
  );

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
      cart,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      sales,
      addSale,
      supplies,
      supplyUnits,
      paymentMethods,
      weeklySales,
      topProducts,
    }),
    [products, addProduct, updateProduct, deleteProduct, cart, addToCart, changeQty, removeFromCart, clearCart, sales, addSale],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}
