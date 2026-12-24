# Planeta Fit — demo de la tienda online y del sistema de ventas

Propuesta para **Planeta Fit Streetwear** (ropa streetwear y deportiva,
Barquisimeto, Venezuela). Es una **demo visual**: muestra cómo se verían y
funcionarían la tienda online para clientes y las pantallas del personal,
para acordar los cambios antes de construir la versión real.

Está hecha con **HTML, CSS y JavaScript nativo (módulos ES)**, sin frameworks,
sin dependencias y sin paso de compilación. Sigue la misma arquitectura que la
demo de Massa Pizzería.

> **Todo es simulado.** Los pedidos, el stock, los puntos y los ajustes se
> guardan en el navegador (`localStorage`): solo se comparten entre pestañas
> del **mismo navegador y equipo**. Nada llega a la tienda ni se cobra nada.
> Las páginas llevan `noindex` y un aviso de "Demo".

---

## Páginas

| Página | Para quién | Qué hace |
|--------|-----------|----------|
| `index.html` | Clientes | Estado abierto/cerrado según el horario, promos del día, catálogo por categorías, buscador (nombre, categoría, marca, SKU), filtros por talla, color, marca y precio, ficha con tallas y colores **según el stock real**, carrito, pedido por **Delivery, Pick-Up o En tienda**, pago (Pago móvil, Zelle, Binance, Efectivo), **seguimiento en vivo**, **Planeta Points**, reseñas y footer con horario, ubicación, redes y WhatsApp. |
| `caja.html` | Caja (PC fijo) | Pedidos web y de vendedores por estado (Nuevos → Preparando → Listos → En camino → Entregados), **verificación de pagos**, venta presencial con carrito y lector de código de barras, puntos de clientes, ticket de 80 mm y **cierre de caja**. Aviso sonoro de pedido nuevo. |
| `vendedor.html` | Vendedores (teléfono) | Entrar con código, catálogo con stock por talla, **escanear** etiquetas (cámara si el navegador lo permite o SKU a mano), carrito del cliente y envío a caja; ve en vivo cuándo se cobra su pedido. |
| `inventario.html` | Encargado | Stock por talla × color, **entradas/salidas** con nota, ajustes de conteo, **alertas de stock bajo** con reposición rápida y **transferencias** entre tiendas. Todo queda en un historial. |
| `admin.html` | Encargado | Resumen del día (ventas, pedidos, unidades, lo más vendido), **catálogo** (agregar/editar/eliminar productos y categorías, precios, agotados, destacados, recomendados, stock por talla y color), pedidos con filtros, clientes con historial y puntos, reseñas y ajustes (delivery, tasa BCV, horario, datos de pago, promociones, pausar pedidos online, datos de demo). |

**Claves de la demo**

- Encargado (admin e inventario): **0000**
- Vendedores: **Carla 1111** · **Pedro 2222**
- Cliente con descuento de puntos listo (10/10): **0414-1234567**
- Otros clientes con puntos: 0414-5550101 (7), 0416-5550404 (5), 0424-5550202 (4)

## Cómo ejecutarla

Los módulos ES no funcionan abriendo el archivo con doble clic: hay que
servir la carpeta con un servidor local.

```bash
cd planeta-fit
python3 -m http.server 8000
# o: npx serve .
```

Luego abre <http://localhost:8000/index.html>.

## Cómo presentarla

1. Abre `index.html`, `caja.html`, `vendedor.html`, `inventario.html` y
   `admin.html` en pestañas del **mismo navegador**. Los enlaces del aviso
   "Demo" abren cada una.
2. En la caja pulsa **Activar sonido** (el navegador no deja sonar nada hasta
   que hagas un clic).
3. **Pedido web:** en el sitio elige un producto, talla y color, y haz el
   pedido con el teléfono `0414-1234567` para mostrar el 20 % de descuento.
   Aparece al instante en la caja; al verificar el pago y avanzar los estados,
   el cliente lo ve moverse en "Mis pedidos". Al entregarlo, puede dejar una
   reseña.
4. **Vendedor:** entra con 1111, agrega productos (o pulsa *Simular escaneo*)
   y envía a caja. En la caja aparece en *Nuevos*; al confirmar el pago el
   vendedor recibe el aviso.
5. **Stock:** cada pedido aparta las unidades. Si una talla/color se agota, el
   sitio la deshabilita. Al anular un pedido el stock vuelve.
6. **Admin:** marca un producto como agotado, cambia un precio, crea una
   categoría o un producto nuevo: el sitio, la caja y los vendedores se
   actualizan solos. Pausa los pedidos online para mostrar el aviso.
7. Botón **☀️ Modo claro / 🌙 Modo oscuro** en el aviso "Demo" de cualquier
   página.
8. Para empezar de cero: /admin → Ajustes → **Restablecer datos de ejemplo**.

La demo arranca con 37 productos, pedidos históricos y en curso, clientes con
puntos, reseñas y movimientos de inventario.

## Reglas de negocio

- **Delivery:** $3 por pedido (configurable en /admin).
- **Stock:** no se puede agregar al carrito más de lo que hay en esa talla y
  color; el servidor simulado lo vuelve a validar al enviar el pedido.
- **Puntos (Planeta Points):** cada compra de **$50 o más** suma 1 punto al
  **confirmar el pago**. Con **10 puntos**, 20 % de descuento en la próxima
  compra (al usarlo se descuentan los 10 puntos). Igual que los sellos de Massa.
- **Agotados:** los productos marcados como agotados no aparecen en el sitio.
- **Horario:** el sitio muestra "Abierto / Cerrado" según el horario de /admin.
- **Bolívares:** precios en Bs con la tasa BCV configurable (0 = no mostrar).
  La tasa de la demo es de ejemplo.
- **Promociones:** banner con promos por día de la semana.
- **Flujo de pedidos:**
  - Delivery: Recibido → Preparando → Listo → En camino → Entregado
  - Pick-Up: Recibido → Preparando → Listo para buscar → Retirado
  - En tienda: Recibido → Apartando → Entregado

---

## Estructura

```
planeta-fit/
├── index.html          Sitio para clientes
├── admin.html          Panel del encargado
├── caja.html           Punto de venta
├── vendedor.html       App para vendedores
├── inventario.html     Gestión de inventario
├── css/
│   ├── styles.css      Tokens (tema oscuro/claro), componentes base y sitio
│   ├── panel.css       Base común de los paneles del personal
│   ├── admin.css       Admin e inventario
│   ├── caja.css        Caja
│   └── vendedor.css    App de vendedores
├── js/
│   ├── core/
│   │   ├── api.js      "Servidor" simulado (catálogo, stock, pedidos, puntos…)
│   │   ├── cart.js     Carrito (funciones puras)
│   │   ├── format.js   Precios, Bs, fechas, escape de HTML
│   │   ├── storage.js  localStorage
│   │   ├── theme.js    Modo oscuro / claro
│   │   └── ui.js       Piezas de interfaz compartidas (toast, pestañas, login, ticket…)
│   ├── data/
│   │   ├── data.js     Datos del negocio y ajustes por defecto
│   │   └── catalogo.js Catálogo inicial (37 productos)
│   └── pages/          Un script por página
└── assets/img/         Logo (SVG)
```

### Pasar a la versión real

`js/core/api.js` es el único lugar que toca los datos. En producción se
reemplaza por llamadas a un servidor real **con los mismos nombres de
funciones** (`getCatalog`, `submitOrder`, `confirmPayment`, `updateStock`…), y
el tiempo real entre pantallas (`subscribe`) pasa de eventos `storage` a
WebSockets o similar. Las páginas no deberían cambiar.

Pendiente para la versión real: fotos de productos (el campo `image` ya
existe; sin foto se dibuja una tarjeta con los colores del producto), número
de WhatsApp y datos de pago reales, tasa BCV automática, autenticación del
personal en el servidor y verificación de pagos con el banco.

### Accesibilidad

Navegación completa por teclado (pestañas con flechas, diálogos nativos con
Escape, foco atrapado en el carrito), foco visible, roles y textos ARIA,
avisos con `aria-live` y animaciones desactivadas con
`prefers-reduced-motion`.
