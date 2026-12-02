// Categorías del menú, en el orden en que se muestran.
export const productCategories = ['Tacos', 'Especialidades', 'Bebidas', 'Extras'];

// Categorías para filtros (incluye "Todos").
export const categories = ['Todos', ...productCategories];

// Ícono por categoría.
export const categoryEmoji = {
  Tacos: '🌮',
  Especialidades: '🫓',
  Bebidas: '🥤',
  Extras: '🧅',
};

// Insumos que consume una unidad de cada producto: [{ supplyId, qty }].
// Ej. 1 taco de adobada = 2 tortillas + 0.03 kg de pastor.
const taco = (meatId) => [
  { supplyId: 's1', qty: 2 },
  { supplyId: meatId, qty: 0.03 },
];

export const defaultRecipes = {
  p1: taco('s3'),
  p2: taco('s2'),
  p3: taco('s5'),
  p4: taco('s6'),
  p5: taco('s7'),
  p6: taco('s8'),
  p7: taco('s9'),
  p8: [
    { supplyId: 's1', qty: 1 },
    { supplyId: 's10', qty: 0.04 },
  ],
  p9: [
    { supplyId: 's1', qty: 1 },
    { supplyId: 's10', qty: 0.04 },
    { supplyId: 's3', qty: 0.04 },
  ],
  p10: [{ supplyId: 's11', qty: 0.5 }],
  p11: [{ supplyId: 's11', qty: 1 }],
  p12: [{ supplyId: 's12', qty: 1 }],
  p13: [{ supplyId: 's13', qty: 1 }],
  p14: [{ supplyId: 's14', qty: 1 }],
  p15: [{ supplyId: 's16', qty: 0.1 }],
};

const baseProducts = [
  // Tacos
  { id: 'p1', name: 'Taco de bistec', category: 'Tacos', price: 17, available: true },
  { id: 'p2', name: 'Taco de adobada', category: 'Tacos', price: 17, available: true },
  { id: 'p3', name: 'Taco de chorizo', category: 'Tacos', price: 17, available: true },
  { id: 'p4', name: 'Taco de carnaza', category: 'Tacos', price: 17, available: true },
  { id: 'p5', name: 'Taco de cabeza', category: 'Tacos', price: 17, available: true },
  { id: 'p6', name: 'Taco de tripa', category: 'Tacos', price: 19, available: true },
  { id: 'p7', name: 'Taco de labio', category: 'Tacos', price: 19, available: false },
  // Especialidades
  { id: 'p8', name: 'Quesadilla', category: 'Especialidades', price: 17, available: true },
  { id: 'p9', name: 'Quesadilla con carne', category: 'Especialidades', price: 25, available: true },
  // Bebidas
  { id: 'p10', name: 'Agua de jamaica (medio litro)', category: 'Bebidas', price: 20, available: true },
  { id: 'p11', name: 'Agua de jamaica (litro)', category: 'Bebidas', price: 30, available: true },
  { id: 'p12', name: 'Refresco 255 ml', category: 'Bebidas', price: 20, available: true },
  { id: 'p13', name: 'Refresco 355 ml', category: 'Bebidas', price: 25, available: true },
  { id: 'p14', name: 'Refresco 500 ml', category: 'Bebidas', price: 30, available: true },
  // Extras
  { id: 'p15', name: 'Orden de cebollitas', category: 'Extras', price: 20, available: true },
];

export const products = baseProducts.map((p) => ({ ...p, recipe: defaultRecipes[p.id] ?? [] }));
