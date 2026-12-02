# 🌮 Tacos el Roger POS

Aplicación móvil de **punto de venta e inventario** para la taquería *Tacos el Roger*, hecha con **React Native + Expo**.

Permite tomar pedidos y cobrar, administrar el menú, llevar el control de insumos con descuento automático al vender y consultar reportes de ventas. Todos los datos se guardan en el teléfono y se conservan al cerrar la app.

> Proyecto de la materia **Desarrollo de Aplicaciones Web en la Nube y Móviles** · CUCEI - Universidad de Guadalajara · Calendario 2026B

---

## Funcionalidades

| Pantalla | Qué hace |
|---|---|
| **Inicio** | Dashboard del día: ventas ($ y número), ticket promedio, producto más vendido, alertas de stock bajo, últimas 3 ventas y accesos rápidos. |
| **Vender** | Punto de venta: cuadrícula de productos con filtro por categoría. El pedido permite ajustar cantidades (+ / −), quitar productos, agregar una nota, elegir mesa o "para llevar" y método de pago (efectivo o tarjeta). En efectivo calcula el cambio. |
| **Ventas** | Historial del más reciente al más antiguo, con filtro *Hoy / Todas* y total vendido. |
| **Detalle de venta** | Ticket con folio, fecha, productos, total, pago y cambio. Permite cancelar la venta; al hacerlo, los insumos regresan al inventario. |
| **Menú** | Productos agrupados por categoría (Tacos, Especialidades, Bebidas, Extras). |
| **Formulario de producto** | Crear, editar y eliminar productos (nombre, categoría, precio, disponible) y definir los insumos que consume cada uno. Valida que el nombre sea obligatorio y que el precio sea mayor a 0. |
| **Inventario** | Insumos con unidad (pieza, kg, litro), cantidad actual y stock mínimo. Los que están por debajo del mínimo se marcan en rojo. |
| **Formulario de insumo** | Crear, editar y eliminar insumos. |
| **Entrada de mercancía** | Registrar lo que llegó y sumarlo al inventario. |
| **Reportes** | Gráfica de barras de los últimos 7 días, los 5 productos más vendidos, totales por método de pago y por categoría. Filtro *Hoy / Semana / Mes*. |
| **Acerca de** | Descripción de la app, versión y datos del proyecto. |

### Cómo funciona el inventario

Cada producto del menú tiene una **receta** con lo que consume por unidad. Por ejemplo:

```
1 taco de adobada = 2 tortillas de maíz + 0.03 kg de carne de pastor
```

Al cobrar una venta se descuentan esos insumos automáticamente. Si algún insumo no alcanza, la app avisa antes de confirmar el cobro. Al cancelar una venta, los insumos regresan al inventario.

---

## Tecnologías

- [Expo](https://expo.dev) SDK 58 · React Native 0.88 · React 19 (JavaScript)
- [React Navigation](https://reactnavigation.org) 7: Stack nativo + barra de pestañas inferior
- [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) para guardar productos, ventas, insumos y entradas en el teléfono
- Context de React para el estado global
- `@expo/vector-icons` (Ionicons)
- ESLint (`eslint-config-expo`)

Las gráficas de Reportes están hechas solo con `View`, sin librerías de gráficas.

---

## Requisitos

- [Node.js](https://nodejs.org) 22.13 o superior (también sirve 24.x; es lo que pide Expo SDK 58)
- La app **Expo Go** en el teléfono ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)), o un emulador de Android / simulador de iOS

## Instalación y ejecución

```bash
git clone https://github.com/danieltacos/tacos-roger-pos.git
cd tacos-roger-pos
npm install
npx expo start
```

Después:

- **En el teléfono:** escanea el código QR con Expo Go (Android) o con la cámara (iOS). El teléfono y la computadora deben estar en la misma red.
- **En Android:** presiona `a` en la terminal (requiere emulador o dispositivo conectado).
- **En el navegador:** presiona `w`.

### Scripts

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor de desarrollo de Expo |
| `npm run android` | Abre la app en Android |
| `npm run ios` | Abre la app en iOS (requiere macOS) |
| `npm run web` | Abre la app en el navegador |
| `npm run lint` | Revisa el código con ESLint |

---

## Estructura del proyecto

```
TacosRogerPOS/
├── App.js                  # Punto de entrada: providers + navegación
├── app.json                # Configuración de Expo (nombre, versión, íconos)
└── src/
    ├── components/         # Componentes reutilizables
    │   ├── inventory/      #   Fila de insumo, selector de insumos, editor de recetas
    │   ├── pos/            #   Mosaico de producto, renglón y hoja del pedido
    │   └── reports/        #   Gráfica de barras y barras de desglose
    ├── context/            # AppContext: estado global y guardado en AsyncStorage
    ├── data/               # Datos iniciales (menú, insumos) e info del proyecto
    ├── navigation/         # Stack raíz, pestañas y nombres de rutas
    ├── screens/            # Una pantalla por archivo
    └── utils/              # Tema, formato, validaciones, inventario, estadísticas, almacenamiento
```

### Componentes reutilizables

`Header`, `Card`, `Button`, `Chip`, `Badge`, `FormField`, `StatCard`, `SectionTitle`, `SaleRow`, `ScreenContainer`, `Footer` y `LoadingScreen`, además de los de inventario, punto de venta y reportes. Todos se importan desde `src/components`.

---

## Navegación

```
Stack raíz
├── Tabs (barra inferior)
│   ├── Inicio
│   ├── Vender        → OrderSheet (modal de cobro)
│   ├── Ventas
│   ├── Inventario
│   └── Menú
├── Detalle de venta
├── Formulario de producto
├── Formulario de insumo
├── Entrada de mercancía
├── Reportes
└── Acerca de
```

Las pantallas secundarias se abren encima de las pestañas y regresan con la flecha ← del encabezado. Los nombres de las rutas están en [`src/navigation/routes.js`](src/navigation/routes.js).

---

## Datos

- **Primer uso:** se cargan el menú y los insumos de ejemplo de `src/data/`. La app empieza sin ventas y el primer folio es `V-0001`.
- **Después:** todo se lee y se guarda en AsyncStorage. Los cambios se conservan al cerrar la app.
- **Reiniciar los datos:** borra los datos de la app desde los ajustes del teléfono (o desinstala Expo Go / la app).
- **Ventas canceladas:** se conservan en el historial, pero no cuentan en los totales ni en los reportes.

---

## Tema

Colores de la marca Tacos el Roger, definidos en [`src/utils/theme.js`](src/utils/theme.js):

| Color | Hex | Uso |
|---|---|---|
| 🟥 Rojo principal | `#B71C3A` | Botones, precios, elementos activos |
| 🟥 Rojo oscuro | `#79132A` | Tarjetas destacadas (ventas del día, total vendido) |
| 🟨 Amarillo | `#F9A825` | Punto de los títulos, día actual en la gráfica, detalles |
| 🟫 Café oscuro | `#302620` | Títulos y texto |
| ⬜ Crema | `#F5F0E6` | Fondo general |
| ⬜ Crema claro | `#FFFAF1` | Tarjetas, encabezado y barra de pestañas |

---

## Créditos

| | |
|---|---|
| **Integrante** | Daniel Munguía de la Rosa |
| **Materia** | Desarrollo de Aplicaciones Web en la Nube y Móviles |
| **Profesor** | Zeus Emanuel Gutiérrez Cobián |
| **Calendario** | 2026B |
| **Institución** | CUCEI - Universidad de Guadalajara |
