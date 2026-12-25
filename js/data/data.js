// data.js
// Datos fijos del negocio: marca, contacto, horario, categorías, tallas, colores,
// formas de pago, programa de puntos, vendedores y ajustes por defecto.
// Lo que el encargado puede cambiar desde /admin (precios, horario, delivery, tasa…)
// se guarda aparte con api.js; aquí solo están los valores iniciales.

export const business = {
  name: "Planeta Fit",
  fullName: "Planeta Fit Streetwear",
  slogan: "Tu estilo, tu actitud",
  tagline: "La mejor ropa streetwear y deportiva",
  region: "Barquisimeto, Lara · Venezuela",
  address: "C.C. Las Trinitarias, nivel 1, local 24 · Av. Lara, Barquisimeto",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Centro+Comercial+Las+Trinitarias+Barquisimeto",
  // Lo que se busca en el mapa de la sección Tienda
  mapQuery: "Centro Comercial Las Trinitarias, Barquisimeto, Lara",
  // Opcional: clave de la Maps Embed API (Google Cloud). Vacía = mapa embebido sin clave
  mapsApiKey: "",
  // DEMO: número de ejemplo
  whatsapp: "+58 412-555-0199",
  whatsappLink: "https://wa.me/584125550199",
  instagram: "@planetafit",
  instagramLink: "https://instagram.com/planetafit",
  tiktok: "@planetafit.ve",
  tiktokLink: "https://www.tiktok.com/@planetafit.ve",
  // Horario por día (0 = domingo)
  schedule: {
    0: { open: "11:00", close: "18:00" },
    1: { open: "10:00", close: "20:00" },
    2: { open: "10:00", close: "20:00" },
    3: { open: "10:00", close: "20:00" },
    4: { open: "10:00", close: "20:00" },
    5: { open: "10:00", close: "21:00" },
    6: { open: "10:00", close: "21:00" }
  },
  paymentMethods: [
    { id: "pago-movil", name: "Pago móvil", icon: "📱", needsRef: true },
    { id: "efectivo", name: "Efectivo", icon: "💵", needsRef: false },
    { id: "zelle", name: "Zelle", icon: "🏦", needsRef: true },
    { id: "binance", name: "Binance (USDT)", icon: "🪙", needsRef: true }
  ]
}

export const DAY_NAMES = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"]

// Secciones: la clasificación sencilla del catálogo, por zona del cuerpo
export const sections = [
  { id: "torso", name: "Torso", icon: "👕" },
  { id: "piernas", name: "Piernas", icon: "👖" },
  { id: "calzado", name: "Calzado", icon: "👟" },
  { id: "cabeza", name: "Cabeza", icon: "🧢" },
  { id: "accesorios", name: "Accesorios", icon: "⌚" },
  { id: "otros", name: "Otros", icon: "🪐" }
]

// Categorías específicas: cada una pertenece a una sección
export const categories = [
  { id: "franelas", name: "Franelas", icon: "👕", section: "torso" },
  { id: "camisas", name: "Camisas", icon: "👔", section: "torso" },
  { id: "sudaderas", name: "Sudaderas", icon: "🧥", section: "torso" },
  { id: "tops", name: "Tops", icon: "🎽", section: "torso" },
  { id: "pantalones", name: "Pantalones", icon: "👖", section: "piernas" },
  { id: "shorts", name: "Shorts", icon: "🩳", section: "piernas" },
  { id: "leggings", name: "Leggings", icon: "🧘", section: "piernas" },
  { id: "zapatos", name: "Zapatos", icon: "👟", section: "calzado" },
  { id: "medias", name: "Medias", icon: "🧦", section: "calzado" },
  { id: "gorras", name: "Gorras", icon: "🧢", section: "cabeza" },
  { id: "relojes", name: "Relojes", icon: "⌚", section: "accesorios" },
  { id: "bolsos", name: "Bolsos", icon: "👜", section: "accesorios" },
  { id: "cinturones", name: "Cinturones", icon: "🪢", section: "accesorios" },
  { id: "joyeria", name: "Joyería", icon: "📿", section: "accesorios" },
  { id: "accesorios", name: "Otros accesorios", icon: "🕶️", section: "accesorios" },
  { id: "conjuntos", name: "Conjuntos", icon: "🏃", section: "otros" },
  { id: "balones", name: "Balones", icon: "⚽", section: "otros" }
]

// Público. "unisex" aparece tanto en Damas como en Caballeros
export const genders = [
  { id: "damas", name: "Damas" },
  { id: "caballeros", name: "Caballeros" },
  { id: "ninos", name: "Niños" }
]
export const UNISEX = "unisex"
export const GENDER_IDS = ["damas", "caballeros", "ninos", UNISEX]

// Piezas de un outfit: un producto por pieza. Cabeza y medias son opcionales
export const outfitSlots = [
  { id: "cabeza", name: "Cabeza", optional: true },
  { id: "torso", name: "Torso" },
  { id: "piernas", name: "Piernas" },
  { id: "calzado", name: "Calzado" },
  { id: "medias", name: "Medias", optional: true }
]

// Tallas de ropa. Los zapatos usan numeración y los accesorios "Única"
export const sizes = ["XS", "S", "M", "L", "XL", "XXL"]
export const shoeSizes = ["38", "39", "40", "41", "42", "43", "44"]
export const kidSizes = ["4", "6", "8", "10", "12", "14"]
export const kidShoeSizes = ["28", "29", "30", "31", "32", "33", "34", "35"]
export const ONE_SIZE = "Única"

export const colors = ["Negro", "Blanco", "Gris", "Azul", "Rojo", "Verde", "Amarillo", "Rosa", "Beige", "Naranja"]
export const colorHex = {
  Negro: "#111113", Blanco: "#f4f4f5", Gris: "#8a8a93", Azul: "#2f6bff", Rojo: "#ff3b3b",
  Verde: "#1fbf6a", Amarillo: "#ffd400", Rosa: "#ff6fb5", Beige: "#d9c4a0", Naranja: "#ff8a1f"
}

// Programa de puntos (igual que los sellos de Massa)
export const pointsCard = {
  goal: 10,           // 10 puntos = descuento
  minOrder: 50,       // compras de $50 o más suman 1 punto al confirmar el pago
  discount: 0.2,      // 20 %
  prizeText: "20% de descuento en tu próxima compra"
}

export const fulfillmentTypes = {
  delivery: { name: "Delivery", icon: "🛵", hint: "Te lo llevamos (Barquisimeto y Cabudare)" },
  pickup: { name: "Pick-Up", icon: "🛍️", hint: "Lo buscas en la tienda, listo y empacado" },
  tienda: { name: "En tienda", icon: "🏬", hint: "Te lo apartamos para probártelo en la tienda" }
}

// Vendedores de piso (entran a /vendedor con su código)
export const sellers = [
  { id: "carla", name: "Carla", code: "1111" },
  { id: "pedro", name: "Pedro", code: "2222" }
]
export const ADMIN_PIN = "0000"

// Para transferencias de inventario
export const stores = [
  { id: "principal", name: "Tienda principal · Las Trinitarias" },
  { id: "centro", name: "Planeta Fit Centro · Av. 20" },
  { id: "almacen", name: "Almacén" }
]

export const defaultSettings = {
  deliveryFee: 3,              // $ por pedido de delivery
  exchangeRate: 980.5,         // Bs por $ (DEMO: tasa BCV de ejemplo; 0 = no mostrar Bs)
  lowStockThreshold: 2,        // alerta cuando una talla/color tiene esta cantidad o menos
  ordersOpen: true,            // pausar pedidos online
  schedule: business.schedule, // horario editable en /admin
  paymentDetails: {
    "pago-movil": "Banesco · 0412-555-0199 · J-50123456-7",
    zelle: "pagos@planetafit.demo · Planeta Fit LLC",
    binance: "Pay ID 381 552 019 · planetafit",
    efectivo: "Dólares o bolívares al recibir o en tienda"
  },
  // days: días de la semana en que sale (0 = domingo); vacío = todos
  promos: [
    { id: "promo-sneaker-friday", text: "🔥 Sneaker Friday: 15% en zapatos seleccionados", days: [5], active: true },
    { id: "promo-2x1-medias", text: "🧦 Medias 2 × $10 todo el fin de semana", days: [0, 6], active: true },
    { id: "promo-delivery", text: "🛵 Delivery gratis en Cabudare los miércoles", days: [3], active: true },
    { id: "promo-nueva", text: "✨ Nueva colección Urban Drop ya disponible", days: [], active: true }
  ]
}
