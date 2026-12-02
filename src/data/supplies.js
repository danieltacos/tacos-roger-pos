// Unidades de medida de los insumos.
export const supplyUnits = ['pza', 'kg', 'L'];

export const unitLabels = {
  pza: 'Pieza',
  kg: 'Kilogramo',
  L: 'Litro',
};

// Insumos iniciales (se cargan solo la primera vez; después se usa lo guardado).
// stock y minStock están en la unidad indicada.
export const supplies = [
  { id: 's1', name: 'Tortillas de maíz', unit: 'pza', stock: 400, minStock: 150 },
  { id: 's2', name: 'Carne de pastor (adobada)', unit: 'kg', stock: 8, minStock: 3 },
  { id: 's3', name: 'Bistec (asada)', unit: 'kg', stock: 6, minStock: 3 },
  { id: 's4', name: 'Suadero', unit: 'kg', stock: 4, minStock: 2 },
  { id: 's5', name: 'Chorizo', unit: 'kg', stock: 3, minStock: 1.5 },
  { id: 's6', name: 'Carnaza', unit: 'kg', stock: 3, minStock: 1.5 },
  { id: 's7', name: 'Cabeza', unit: 'kg', stock: 2.5, minStock: 1.5 },
  { id: 's8', name: 'Tripa', unit: 'kg', stock: 1, minStock: 1.5 },
  { id: 's9', name: 'Labio', unit: 'kg', stock: 0.8, minStock: 1 },
  { id: 's10', name: 'Queso Oaxaca', unit: 'kg', stock: 3, minStock: 1 },
  { id: 's11', name: 'Agua de jamaica', unit: 'L', stock: 12, minStock: 5 },
  { id: 's12', name: 'Refresco 255 ml', unit: 'pza', stock: 24, minStock: 12 },
  { id: 's13', name: 'Refresco 355 ml', unit: 'pza', stock: 10, minStock: 12 },
  { id: 's14', name: 'Refresco 500 ml', unit: 'pza', stock: 24, minStock: 12 },
  { id: 's15', name: 'Cebolla', unit: 'kg', stock: 5, minStock: 2 },
  { id: 's16', name: 'Cebolla cambray', unit: 'kg', stock: 2, minStock: 1 },
  { id: 's17', name: 'Cilantro', unit: 'kg', stock: 0.5, minStock: 0.3 },
];
