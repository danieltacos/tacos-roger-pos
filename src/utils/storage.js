import AsyncStorage from '@react-native-async-storage/async-storage';

// Claves de AsyncStorage. Si cambia la forma de una colección, sube su versión.
// supplies pasó a v2 en la Fase 6 (nuevas unidades pza/kg/L y nuevo catálogo de insumos).
export const STORAGE_KEYS = {
  products: '@tacosroger/v1/products',
  sales: '@tacosroger/v1/sales',
  supplies: '@tacosroger/v2/supplies',
  entries: '@tacosroger/v1/entries',
};

// Claves de versiones anteriores que ya no se usan.
const LEGACY_KEYS = ['@tacosroger/v1/supplies'];

/**
 * Lee todas las colecciones guardadas.
 * Devuelve { products, sales, supplies, entries }; cada una es null si nunca se ha guardado
 * (primer uso) o si el dato guardado está dañado.
 */
export async function loadAll() {
  const entries = await AsyncStorage.multiGet(Object.values(STORAGE_KEYS));
  const byKey = Object.fromEntries(entries);
  const result = {};
  for (const [name, key] of Object.entries(STORAGE_KEYS)) {
    const raw = byKey[key];
    if (raw == null) {
      result[name] = null;
      continue;
    }
    try {
      const parsed = JSON.parse(raw);
      result[name] = Array.isArray(parsed) ? parsed : null;
    } catch {
      console.warn(`[storage] Dato dañado en ${key}; se usarán los datos iniciales.`);
      result[name] = null;
    }
  }
  // Limpieza de claves viejas (no importa si falla).
  AsyncStorage.multiRemove(LEGACY_KEYS).catch(() => {});
  return result;
}

/** Guarda una colección (products | sales | supplies | entries). */
export async function saveCollection(name, value) {
  const key = STORAGE_KEYS[name];
  if (!key) throw new Error(`Colección desconocida: ${name}`);
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
