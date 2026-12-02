import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { products as initialProducts, categories, productCategories, categoryEmoji } from '../data/products';
import { supplies as initialSupplies, supplyUnits } from '../data/supplies';
import { paymentMethods, weeklySales, topProducts } from '../data/sales';
import { toLocalISO, formatFolio } from '../utils/format';
import { loadAll, saveCollection } from '../utils/storage';

// Estado global de la app.
// Productos, ventas e inventario se guardan en AsyncStorage y se conservan al cerrar la app.
// El pedido actual (cart) vive solo en memoria.
const AppContext = createContext(null);

const business = { name: 'Tacos el Roger', cashier: 'Roger', version: '1.0.0' };

const newId = () => `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// Siguiente número de folio. Las ventas nunca se borran (solo se cancelan),
// así que el máximo + 1 siempre es consecutivo y no se repite.
const nextFolioNumber = (sales) => sales.reduce((max, s) => Math.max(max, s.folio ?? 0), 0) + 1;

// Guarda una colección cada vez que cambia, solo después de haber cargado los datos
// (si no, los datos iniciales sobrescribirían lo guardado antes de leerlo).
function usePersist(name, value, hydrated) {
  useEffect(() => {
    if (!hydrated) return;
    saveCollection(name, value).catch((err) => console.warn(`[storage] No se pudo guardar ${name}:`, err));
  }, [name, value, hydrated]);
}

export function AppProvider({ children, fallback = null }) {
  const [hydrated, setHydrated] = useState(false);
  const [products, setProducts] = useState(initialProducts);
  const [sales, setSales] = useState([]);
  const [supplies, setSupplies] = useState(initialSupplies);
  const [cart, setCart] = useState([]);

  // ---- Carga inicial desde AsyncStorage ----
  useEffect(() => {
    let active = true;
    loadAll()
      .then((stored) => {
        if (!active) return;
        // Primer uso: no hay nada guardado → se quedan los datos iniciales.
        if (stored.products) setProducts(stored.products);
        if (stored.sales) setSales(stored.sales);
        if (stored.supplies) setSupplies(stored.supplies);
      })
      .catch((err) => console.warn('[storage] No se pudieron cargar los datos:', err))
      .finally(() => active && setHydrated(true));
    return () => {
      active = false;
    };
  }, []);

  usePersist('products', products, hydrated);
  usePersist('sales', sales, hydrated);
  usePersist('supplies', supplies, hydrated);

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
  /**
   * Registra una venta cobrada. data: { items, total, payment, table, note, cashReceived, change, cashier }.
   * Se calcula fuera del updater para que el folio devuelto sea el mismo que se guarda.
   */
  const addSale = useCallback(
    (data) => {
      const folio = nextFolioNumber(sales);
      const sale = {
        ...data,
        items: data.items.map(({ productId, name, price, qty }) => ({ productId, name, price, qty })),
        folio,
        id: formatFolio(folio),
        date: toLocalISO(),
        status: 'Pagada',
      };
      setSales((prev) => [sale, ...prev]);
      return sale;
    },
    [sales],
  );

  // Cancela una venta: se conserva en el historial pero ya no cuenta en los totales.
  const cancelSale = useCallback((id) => {
    setSales((prev) =>
      prev.map((s) => (s.id === id && s.status !== 'Cancelada' ? { ...s, status: 'Cancelada', cancelledAt: toLocalISO() } : s)),
    );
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
      cart,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      sales,
      addSale,
      cancelSale,
      supplies,
      setSupplies,
      supplyUnits,
      paymentMethods,
      weeklySales,
      topProducts,
    }),
    [
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      cart,
      addToCart,
      changeQty,
      removeFromCart,
      clearCart,
      sales,
      addSale,
      cancelSale,
      supplies,
    ],
  );

  // Mientras se leen los datos guardados no se muestra la app,
  // para no pintar datos iniciales que luego cambian de golpe.
  if (!hydrated) return fallback;

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp debe usarse dentro de <AppProvider>');
  return ctx;
}
