# 🌮 Tacos el Roger POS

**Punto de venta e inventario móvil para la taquería *Tacos el Roger*.**

> Proyecto de la materia **Desarrollo de Aplicaciones Web en la Nube y Móviles** · Profesor **Zeus Emanuel Gutiérrez Cobián** · CUCEI - Universidad de Guadalajara · Calendario **2026B**

---

## 1. Descripción general

*Tacos el Roger POS* es una aplicación móvil hecha con **React Native + Expo** que funciona como caja registradora y control de inventario de la taquería.

Desde el teléfono se pueden tomar pedidos y cobrar en efectivo (con cálculo de cambio) o con tarjeta. También se puede administrar el menú, llevar el control de los insumos (tortillas, carnes, refrescos…) y consultar cuánto se vendió en el día, la semana o el mes.

Cada producto del menú tiene una "receta" con los insumos que consume. Al cobrar una venta, el inventario se descuenta solo. Todos los datos se guardan en el teléfono y se conservan aunque se cierre la app.

---

## 2. Problema o necesidad que resuelve

En una taquería pequeña los pedidos se suelen anotar en papel y las cuentas se hacen a mano. Esto provoca varios problemas:

- **Errores al cobrar y al dar cambio** en las horas de más trabajo.
- **No se sabe cuánto se vendió** en el día ni qué productos se venden más hasta hacer cuentas al cierre.
- **Los insumos se acaban sin aviso**: uno se entera de que no hay tortillas o carne cuando ya hay clientes esperando.
- **No hay historial**: si un cliente reclama o se cancela una venta, no queda registro.

La app resuelve esto con un punto de venta rápido para el mostrador, un historial de ventas con ticket, un inventario que se descuenta solo con cada venta y avisa en rojo cuando algo está por acabarse, y reportes que muestran al momento cómo va el negocio. Todo funciona en un celular, sin computadora ni internet.

---

## 3. Integrantes del equipo

| Integrante | Rol |
|---|---|
| **Daniel Munguía de la Rosa** | Desarrollador único: definición de requerimientos, diseño de la interfaz, programación, pruebas y documentación. Dirigió y revisó el trabajo generado con IA. |

---

## 4. Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| [Expo](https://expo.dev) SDK 58 + React Native 0.88 + React 19 | Base de la app móvil (JavaScript) |
| [React Navigation](https://reactnavigation.org) 7 | Navegación: Stack nativo + barra de pestañas inferior |
| Context de React | Estado global (productos, pedido, ventas, insumos) |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) | Guardar los datos en el teléfono |
| `@expo/vector-icons` (Ionicons) | Íconos |
| ESLint (`eslint-config-expo`) | Revisión del código |
| Git + GitHub | Control de versiones (un commit por fase) |
| [draw.io](https://app.diagrams.net) | Diagrama de navegación |

Las gráficas de Reportes están hechas solo con `View`, sin librerías de gráficas.

**Paleta de colores** (la de la marca, definida en [`src/utils/theme.js`](src/utils/theme.js)):

| | Color | Hex | Uso |
|---|---|---|---|
| 🟥 | Rojo principal | `#B71C3A` | Botones, precios, elementos activos |
| 🟥 | Rojo oscuro | `#79132A` | Tarjetas destacadas |
| 🟨 | Amarillo | `#F9A825` | Punto de los títulos, día actual, detalles |
| 🟫 | Café oscuro | `#302620` | Títulos y texto |
| ⬜ | Crema | `#F5F0E6` | Fondo general |
| ⬜ | Crema claro | `#FFFAF1` | Tarjetas, encabezado y barra de pestañas |

---

## 5. Herramientas de IA utilizadas

- **Claude Code** (Anthropic), dentro de la app de escritorio de Claude, con el modelo **Claude Opus 5.5**.

Claude Code trabajó directamente sobre la carpeta del proyecto: creó y editó los archivos, instaló dependencias, ejecutó el lint, abrió la app en un navegador integrado para probarla (a tamaño de teléfono) e hizo los commits y el push a GitHub cuando se le pidió.

---

## 6. Cómo se usó la IA (prompts principales)

El proyecto se construyó **por fases**: en cada una se dio un prompt con los requisitos, la IA hizo los cambios, los probó y explicó qué hizo. Después se revisó el resultado y se pidió el commit.

| Fase | Prompt principal (resumido) | Resultado |
|---|---|---|
| 1-2 | *"Crea una app móvil en React Native con Expo llamada 'Tacos el Roger POS', en JavaScript… tema oscuro naranja/rojo, React Navigation con barra de pestañas: Inicio, Vender, Ventas, Inventario y Menú… pantallas secundarias… carpetas src/screens, components, navigation, data, context y utils… solo la parte visual con datos de ejemplo. Inicializa git."* | Estructura del proyecto, navegación y todas las pantallas con datos de ejemplo |
| 3 | *"En la pestaña Menú muestra los productos agrupados por categoría… tacos de bistec, adobada, chorizo… cada uno con precio… formulario funcional para crear y editar productos con validaciones: nombre obligatorio y precio mayor a 0. Permite eliminar. Usa un Context de React."* | Menú real, formulario con validaciones y estado global |
| 4 | *"En la pestaña Vender crea el punto de venta… cantidades (+/−), quitar producto, nota opcional, mesa o para llevar, total, método de pago y, si es efectivo, cuánto paga el cliente para calcular el cambio. Un botón Cobrar."* | Punto de venta completo |
| 5 | *"Cada venta cobrada debe guardarse con folio consecutivo… usa AsyncStorage para ventas, productos e inventario… Ventas con filtro Hoy/Todas… detalle tipo ticket con opción de cancelarla."* | Datos persistentes, historial y ticket |
| 6 | *"En Inventario lleva el control de insumos… formulario para registrar entradas… cada producto puede tener insumos asociados (1 taco de pastor = 2 tortillas + 0.03 kg de pastor) y al cobrar se descuenta automáticamente. Marca en rojo los insumos bajo el mínimo."* | Inventario con recetas y descuento automático |
| 7 | *"Convierte Inicio en el dashboard principal: ventas del día, ticket promedio, producto más vendido, alertas de stock bajo, últimas 3 ventas y accesos rápidos."* | Dashboard |
| 8 | *"Crea la pantalla Reportes con: ventas de los últimos 7 días en una gráfica de barras hecha con Views, los 5 más vendidos, total por método de pago y por categoría. Filtro Hoy, Semana y Mes."* | Reportes |
| 9 | *"Crea un componente reutilizable Footer… y la pantalla Acerca de con la información del proyecto, descripción y versión."* | Footer y Acerca de |
| 10 | *"Cambia el tema a estos colores: rojo #B71C3A, rojo oscuro #79132A, amarillo #F9A825, café #302620, crema #F5F0E6, crema claro #FFFAF1."* | Tema claro con la paleta de la marca |
| Extra | *"Sube el proyecto a GitHub"*, *"Genera un diagrama de navegación en draw.io"*, *"Crea un README"* | Repositorio, diagrama y esta documentación |

**Lo que hizo la IA en cada fase:**

- Escribir y modificar el código siguiendo la estructura de carpetas pedida.
- Probar cada función en el navegador antes de entregarla, por ejemplo: crear un producto inválido para ver los errores, cobrar con efectivo y revisar el cambio, recargar la página para comprobar que los datos se conservan, o cancelar una venta para ver que el inventario regresa.
- Correr el lint y corregir los problemas que encontraba.
- Avisar de las decisiones que tomó por su cuenta, por ejemplo: el precio de las cebollitas (no se había dado), que "Mes" es el mes en curso o que la cancelación regresa los insumos.
- Migrar los datos guardados cuando cambió su estructura, para no perder las ventas de una fase a otra.

**Lo que hizo el integrante:**

- Definir los requisitos de cada fase, el menú, los precios y la paleta de colores.
- Revisar cada resultado y decidir cuándo hacer commit y subir a GitHub.

---

## 7. Funcionalidades principales

| Pantalla | Qué hace |
|---|---|
| **Inicio** | Dashboard del día: ventas ($ y número), ticket promedio, producto más vendido, alertas de stock bajo, últimas 3 ventas, accesos rápidos y footer con datos del proyecto. |
| **Vender** | Productos disponibles en cuadrícula con filtro por categoría. El pedido permite cantidades (+ / −), quitar productos, nota (ej. "sin cebolla"), mesa o para llevar y pago en efectivo (con cambio) o tarjeta. |
| **Ventas** | Historial del más reciente al más antiguo, con filtro *Hoy / Todas* y total vendido. |
| **Detalle de venta** | Ticket con folio consecutivo, fecha, hora, productos, total, pago y cambio. Permite cancelar; al hacerlo, los insumos regresan al inventario. |
| **Menú** | Productos agrupados por categoría (Tacos, Especialidades, Bebidas, Extras). |
| **Formulario de producto** | Crear, editar y eliminar productos y definir los insumos que consume cada uno. Valida que el nombre sea obligatorio y que el precio sea mayor a 0. |
| **Inventario** | Insumos con unidad (pieza, kg, litro), cantidad y stock mínimo. Los que están bajo el mínimo se marcan en rojo. Tiene buscador. |
| **Formulario de insumo / Entrada de mercancía** | Crear, editar y eliminar insumos, y sumar al inventario la mercancía que llega. |
| **Reportes** | Gráfica de los últimos 7 días, los 5 más vendidos, totales por método de pago y por categoría. Filtro *Hoy / Semana / Mes*. |
| **Acerca de** | Descripción, versión y datos del proyecto. |

**Datos:**

- La primera vez se carga el menú y los insumos de ejemplo. La app empieza sin ventas y el primer folio es `V-0001`.
- Desde ahí todo se guarda en el teléfono con AsyncStorage.
- Las ventas canceladas se conservan en el historial, pero no cuentan en los totales.

---

## 8. Estructura del proyecto

```
TacosRogerPOS/
├── App.js                  # Punto de entrada: providers + navegación
├── app.json                # Configuración de Expo (nombre, versión, íconos)
├── docs/
│   ├── navegacion.drawio   # Diagrama de navegación (abrir en draw.io)
│   └── capturas/           # Capturas de pantalla
└── src/
    ├── components/         # Componentes reutilizables (Header, Card, Button, Footer…)
    │   ├── inventory/      #   Fila de insumo, selector de insumos, editor de recetas
    │   ├── pos/            #   Mosaico de producto, renglón y hoja del pedido
    │   └── reports/        #   Gráfica de barras y barras de desglose
    ├── context/            # AppContext: estado global y guardado en AsyncStorage
    ├── data/               # Datos iniciales (menú, insumos) e info del proyecto
    ├── navigation/         # Stack raíz, pestañas y nombres de rutas
    ├── screens/            # Una pantalla por archivo
    └── utils/              # Tema, formato, validaciones, inventario, estadísticas, almacenamiento
```

**Navegación:**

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

El diagrama completo, con qué botón lleva a cada pantalla, está en [`docs/navegacion.drawio`](docs/navegacion.drawio). Se abre en [app.diagrams.net](https://app.diagrams.net) o con la extensión *Draw.io Integration* de VS Code.

---

## 9. Instrucciones para instalar y ejecutar

**Requisitos:**

- [Node.js](https://nodejs.org) 22.13 o superior (también sirve 24.x; es lo que pide Expo SDK 58).
- La app **Expo Go** en el teléfono ([Android](https://play.google.com/store/apps/details?id=host.exp.exponent) / [iOS](https://apps.apple.com/app/expo-go/id982107779)), o un emulador.

**Pasos:**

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

| Comando | Descripción |
|---|---|
| `npm start` | Inicia el servidor de desarrollo |
| `npm run android` / `npm run ios` / `npm run web` | Abre la app en esa plataforma |
| `npm run lint` | Revisa el código con ESLint |

Para empezar desde cero, borra los datos de la app (o de Expo Go) desde los ajustes del teléfono.

---

## 10. Capturas de pantalla

Tomadas con datos de demostración, a tamaño de teléfono.

| Inicio (dashboard) | Vender | Cobro con cambio |
|:---:|:---:|:---:|
| <img src="docs/capturas/01-inicio.jpg" width="230" alt="Inicio"> | <img src="docs/capturas/02-vender.jpg" width="230" alt="Vender"> | <img src="docs/capturas/03-cobro.jpg" width="230" alt="Cobro"> |

| Ventas | Ticket de venta | Menú |
|:---:|:---:|:---:|
| <img src="docs/capturas/04-ventas.jpg" width="230" alt="Ventas"> | <img src="docs/capturas/05-ticket.jpg" width="230" alt="Ticket"> | <img src="docs/capturas/06-menu.jpg" width="230" alt="Menú"> |

| Producto e insumos que consume | Inventario (stock bajo en rojo) | Reportes |
|:---:|:---:|:---:|
| <img src="docs/capturas/07-producto.jpg" width="230" alt="Formulario de producto"> | <img src="docs/capturas/08-inventario.jpg" width="230" alt="Inventario"> | <img src="docs/capturas/09-reportes.jpg" width="230" alt="Reportes"> |

| Reportes: pago y categoría | Footer en Inicio | Acerca de |
|:---:|:---:|:---:|
| <img src="docs/capturas/10-reportes-desglose.jpg" width="230" alt="Desglose de reportes"> | <img src="docs/capturas/11-inicio-footer.jpg" width="230" alt="Footer"> | <img src="docs/capturas/12-acerca-de.jpg" width="230" alt="Acerca de"> |

**Evidencias:**

- Repositorio: https://github.com/danieltacos/tacos-roger-pos
- Historial de commits (uno por fase): https://github.com/danieltacos/tacos-roger-pos/commits/master
- Diagrama de navegación: [`docs/navegacion.drawio`](docs/navegacion.drawio)

---

## 11. Conclusiones del equipo

- **Construir por fases funcionó bien.** Empezar solo con la parte visual y después ir agregando lógica (menú, punto de venta, guardado, inventario, reportes) permitió probar cada parte antes de pasar a la siguiente, y deja un historial claro en Git con un commit por fase.
- **Organizar el código desde el inicio ahorró trabajo.** Separar pantallas, componentes, navegación, datos, estado y utilidades hizo que los cambios grandes fueran sencillos. El cambio de tema de la Fase 10, por ejemplo, se resolvió casi todo en un solo archivo de colores.
- **El estado global y la persistencia son el corazón de la app.** Con un Context de React y AsyncStorage, las ventas, el menú y el inventario se mantienen sincronizados entre pantallas y no se pierden al cerrar la app. Una lección importante fue cuidar los datos ya guardados cuando cambia su estructura.
- **La IA aceleró mucho el desarrollo, pero requiere dirección y revisión.** Claude Code generó el código, lo probó y explicó sus decisiones. Aun así, fue necesario dar requisitos claros, revisar los resultados y validar los supuestos que hizo por su cuenta, como precios o cantidades de las recetas. Los prompts específicos, con datos concretos, dieron mejores resultados.
- **El resultado resuelve una necesidad real.** La app sirve para cobrar más rápido, saber al momento cuánto se vende y no quedarse sin insumos. Como mejoras futuras quedan: imprimir o compartir el ticket, respaldar los datos en la nube, manejar varios usuarios o cajeros, y reportes exportables.

---

<sub>Tacos el Roger POS · v1.0.0 · Daniel Munguía de la Rosa · CUCEI - Universidad de Guadalajara · 2026B</sub>
