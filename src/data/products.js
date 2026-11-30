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

export const products = [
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
