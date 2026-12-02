import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  products as initialProducts,
  defaultRecipes,
  categories,
  productCategories,
  categoryEmoji,
} from '../data/products';
import { supplies as initialSupplies, supplyUnits, unitLabels } from '../data/supplies';
import { paymentMethods, weeklySales, topProducts } from '../data/sales';
import { toLocalISO, formatFolio } from '../utils/format';
import { loadAll, saveCollection } from '../utils/storage';
import { computeConsumption, applyConsumption, round3 } from '../utils/inventory';

// Estado global de la app.
// Productos, ventas, insumos y entradas se guardan en AsyncStorage y se conservan al cerrar la app.
// El pedido actual (cart) vive solo en memoria.
const AppContext = createContext(null);

const business = { name: 'Tacos el Roger', cashier: 'Roger', version: '1.0.0' };

const newId = (prefix) => `${prefix}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

// Siguiente número de folio. Las ventas nunca se borran (solo se cancelan),
// así que el máximo + 1 siempre es consecutivo y no se repite.
const nextFolioNumber = (sales) => sales.reduce((max, s) => Math.max(max, s.folio ?? 0), 0) + 1;

// Productos guardados antes de la Fase 6 no tienen receta: se les pone la receta inicial.
const migrateProducts = (list) =>
  list.map((p) => (Array.isArray(p.recipe) ? p : { ...p, recipe: defaultRecipes[p.id] ?? [] }));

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
  const [entries, setEntries] = useState([]);
  const [cart, setCart] = useState([]);

  // ---- Carga inicial desde AsyncStorage ----
  useEffect(() => {
    let active = true;
    loadAll()
      .then((stored) => {
        if (!active) return;
        // Primer uso: no hay nada guardado → se quedan los datos iniciales.
        if (stored.products) setProducts(migrateProducts(stored.products));
        if (stored.sales) setSales(stored.sales);
        if (stored.supplies) setSupplies(stored.supplies);
        if (stored.entries) setEntries(stored.entries);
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
  usePersist('entries', entries, hydrated);

  // ---- Productos ----
  const addProduct = useCallback((data) => {
    const product = { recipe: [], ...data, id: newId('p') };
    setProducts((prev) => [...prev, product]);
    return product;
  }, []);

  const updateProduct = useCallback((id, data) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...data, id } : p)));
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  // ---- Insumos ----
  const addSupply = useCallback((data) => {
    const supply = { ...data, id: newId('s') };
    setSupplies((prev) => [...prev, supply]);
    return supply;
  }, []);

  const updateSupply = useCallback((id, data) => {
    setSupplies((prev) => prev.map((s) => (s.id === id ? { ...s, ...data, id } : s)));
  }, []);

  // Al eliminar un insumo también se quita de las recetas de los productos.
  const deleteSupply = useCallback((id) => {
    setSupplies((prev) => prev.filter((s) => s.id !== id));
    setProducts((prev) =>
      prev.map((p) =>
        p.recipe?.some((r) => r.supplyId === id) ? { ...p, recipe: p.recipe.filter((r) => r.supplyId !== id) } : p,
      ),
    );
  }, []);

  /** Registra una entrada de mercancía: suma la cantidad al insumo y guarda el movimiento. */
  const addEntry = useCallback(
    ({ supplyId, qty, note = '' }) => {
      const supply = supplies.find((s) => s.id === supplyId);
      if (!supply) return null;
      const entry = {
        id: newId('e'),
        supplyId,
        supplyName: supply.name,
        unit: supply.unit,
        qty: round3(qty),
        note,
        date: toLocalISO(),
      };
      setSupplies((prev) => prev.map((s) => (s.id === supplyId ? { ...s, stock: round3(s.stock + qty) } : s)));
      setEntries((prev) => [entry, ...prev]);
      return entry;
    },
    [supplies],
  );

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
   * Registra una venta cobrada y descuenta del inventario lo que consumen sus productos.
   * data: { items, total, payment, table, note, cashReceived, change, cashier }.
   * El consumo se guarda en la venta para poder regresarlo si se cancela.
   */
  const addSale = useCallback(
    (data) => {
      const folio = nextFolioNumber(sales);
      const items = data.items.map(({ productId, name, price, qty }) => ({ productId, name, price, qty }));
      const consumption = computeConsumption(items, products);
      const sale = {
        ...data,
        items,
        consumption,
        folio,
        id: formatFolio(folio),
        date: toLocalISO(),
        status: 'Pagada',
      };
      setSales((prev) => [sale, ...prev]);
      setSupplies((prev) => applyConsumption(prev, consumption, -1));
      return sale;
    },
    [sales, products],
  );

  // Cancela una venta: se conserva en el historial, ya no cuenta en los totales
  // y los insumos que había descontado regresan al inventario.
  const cancelSale = useCallback(
    (id) => {
      const sale = sales.find((s) => s.id === id);
      if (!sale || sale.status === 'Cancelada') return;
      setSales((prev) =>
        prev.map((s) => (s.id === id ? { ...s, status: 'Cancelada', cancelledAt: toLocalISO() } : s)),
      );
      setSupplies((prev) => applyConsumption(prev, sale.consumption ?? [], +1));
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
      cancelSale,
      supplies,
      addSupply,
      updateSupply,
      deleteSupply,
      entries,
      addEntry,
      supplyUnits,
      unitLabels,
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
      addSupply,
      updateSupply,
      deleteSupply,
      entries,
      addEntry,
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
