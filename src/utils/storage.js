import AsyncStorage from '@react-native-async-storage/async-storage';

// Claves de AsyncStorage. Si cambia la forma de los datos, sube la versión (v1 → v2).
export const STORAGE_KEYS = {
  products: '@tacosroger/v1/products',
  sales: '@tacosroger/v1/sales',
  supplies: '@tacosroger/v1/supplies',
};

/**
 * Lee todas las colecciones guardadas.
 * Devuelve { products, sales, supplies }; cada una es null si nunca se ha guardado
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
  return result;
}

/** Guarda una colección (products | sales | supplies). */
export async function saveCollection(name, value) {
  const key = STORAGE_KEYS[name];
  if (!key) throw new Error(`Colección desconocida: ${name}`);
  await AsyncStorage.setItem(key, JSON.stringify(value));
}
