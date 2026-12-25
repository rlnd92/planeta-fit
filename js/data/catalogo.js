// catalogo.js
// Catálogo inicial de la demo. Al abrir la demo por primera vez se copia al
// localStorage (api.js) y desde ahí lo edita el encargado en /admin.
//
// Cada producto:
//   value       id único
//   sku         código (también sirve como "código de barras" en /vendedor)
//   name, brand, category (categoría específica: franelas, shorts…), description
//   gender      "damas" | "caballeros" | "ninos" | "unisex" (unisex sale en Damas y Caballeros)
//   price       precio en $; compareAt = precio anterior (para ofertas)
//   offerNote   texto breve de la oferta ("Oferta en tallas 40 a 43")
//   offerSizes  tallas con el precio de oferta; vacío = todas. Las demás van a precio normal
//   sizes       tallas disponibles; colors = colores disponibles
//   stock       { "M-Negro": 5, "42-Blanco": 3, ... }  ← talla-color
//   tags        "nuevo" | "oferta" | "destacado" | "recomendado"
//   image       ruta opcional a una foto (assets/img/...). Sin foto se dibuja una tarjeta de color

import { sizes as APPAREL, shoeSizes as SHOES, kidSizes as KIDS, kidShoeSizes as KID_SHOES, ONE_SIZE } from "./data.js"

// Generador pseudoaleatorio con semilla: el stock de ejemplo sale igual en cada navegador
const seeded = (seed) => () => {
  seed = (seed * 9301 + 49297) % 233280
  return seed / 233280
}

// Stock de ejemplo por talla y color. Algunas combinaciones quedan en 0 o en 1-2 (stock bajo)
const makeStock = (sizes, colors, seed, max = 8) => {
  const rand = seeded(seed)
  const stock = {}
  sizes.forEach(size => colors.forEach(color => {
    const r = rand()
    stock[`${size}-${color}`] = r < 0.05 ? 0 : r < 0.12 ? 1 + Math.floor(rand() * 2) : 3 + Math.floor(rand() * (max - 2))
  }))
  return stock
}

let n = 0
const P = ({ sizes = APPAREL, colors, stockMax, ...rest }) => {
  n += 1
  return {
    value: rest.value,
    sku: `PF${String(1000 + n)}`,
    name: rest.name,
    brand: rest.brand,
    category: rest.category,
    gender: rest.gender ?? "unisex",
    description: rest.description,
    price: rest.price,
    compareAt: rest.compareAt ?? null,
    offerNote: rest.offerNote ?? "",
    offerSizes: [...(rest.offerSizes ?? [])],
    sizes: [...sizes],
    colors: [...colors],
    stock: makeStock(sizes, colors, n * 37 + 11, stockMax),
    tags: rest.tags ?? [],
    image: rest.image ?? "",
    soldOut: false
  }
}

const S = SHOES
const U = [ONE_SIZE]

export const catalogo = [
  // CALZADO · zapatos
  P({ value: "nike-air-force-1", name: "Air Force 1 '07", brand: "Nike", category: "zapatos", gender: "unisex", price: 120, sizes: S, colors: ["Blanco", "Negro"], tags: ["destacado", "recomendado"],
    description: "El clásico de la cancha a la calle. Piel, suela de goma y Air en el talón." }),
  P({ value: "nike-dunk-low", name: "Dunk Low Retro", brand: "Nike", category: "zapatos", gender: "unisex", price: 135, sizes: S, colors: ["Gris", "Verde", "Azul"], tags: ["nuevo", "destacado"],
    description: "Bloques de color retro, perfil bajo y acolchado en el tobillo." }),
  P({ value: "adidas-samba", name: "Samba OG", brand: "Adidas", category: "zapatos", gender: "unisex", price: 110, sizes: S, colors: ["Blanco", "Negro"], tags: ["recomendado"],
    description: "Silueta de fútbol sala de los 50 con puntera de ante y suela de goma." }),
  P({ value: "adidas-forum-low", name: "Forum Low", brand: "Adidas", category: "zapatos", gender: "unisex", offerNote: "Oferta en tallas 40 a 43", offerSizes: ["40", "41", "42", "43"], price: 95, compareAt: 115, sizes: S, colors: ["Blanco", "Azul"], tags: ["oferta"],
    description: "Correa en el tobillo, estilo básquet ochentero." }),
  P({ value: "puma-suede", name: "Suede Classic XXI", brand: "Puma", category: "zapatos", gender: "caballeros", price: 75, sizes: S, colors: ["Negro", "Rojo", "Azul"], tags: [],
    description: "Ante suave con la Formstrip de siempre. Cómodo para todo el día." }),
  P({ value: "puma-rs-x", name: "RS-X Efekt", brand: "Puma", category: "zapatos", gender: "unisex", offerNote: "Últimos pares: todas las tallas", price: 90, compareAt: 110, sizes: S, colors: ["Blanco", "Gris"], tags: ["oferta"],
    description: "Chunky sneaker con amortiguación RS y mezcla de materiales." }),
  P({ value: "nb-550", name: "550", brand: "New Balance", category: "zapatos", gender: "caballeros", price: 125, sizes: S, colors: ["Blanco", "Verde"], tags: ["nuevo"],
    description: "El regreso del básquet del 89. Piel premium y perfil limpio." }),

  // PIERNAS · pantalones y shorts
  P({ value: "jean-baggy", name: "Jean Baggy 90s", brand: "Planeta Fit", category: "pantalones", gender: "unisex", price: 38, sizes: ["S", "M", "L", "XL"], colors: ["Azul", "Negro"], tags: ["destacado"],
    description: "Corte ancho, tiro medio, denim rígido de 13 oz con lavado vintage." }),
  P({ value: "jogger-fleece", name: "Jogger Fleece Tech", brand: "Nike", category: "pantalones", gender: "caballeros", price: 65, sizes: APPAREL, colors: ["Negro", "Gris"], tags: ["recomendado"],
    description: "Tela técnica liviana, puños ajustados y bolsillo con cierre." }),
  P({ value: "cargo-ripstop", name: "Cargo Ripstop", brand: "Planeta Fit", category: "pantalones", gender: "caballeros", price: 42, sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Verde", "Beige", "Negro"], tags: ["nuevo"],
    description: "Seis bolsillos, tela ripstop y ajuste en el tobillo con cordón." }),
  P({ value: "short-denim", name: "Short Denim Jorts", brand: "Planeta Fit", category: "shorts", gender: "caballeros", price: 28, sizes: ["S", "M", "L", "XL"], colors: ["Azul"], tags: [],
    description: "Largo bajo la rodilla, como en los 2000." }),

  // TORSO · franelas
  P({ value: "oversize-planeta", name: "Oversize Planeta Logo", brand: "Planeta Fit", category: "franelas", gender: "unisex", price: 22, sizes: APPAREL, colors: ["Negro", "Blanco", "Verde"], tags: ["destacado", "recomendado"],
    description: "Algodón peinado 240 g, hombro caído y logo en serigrafía." }),
  P({ value: "basic-tee", name: "Basic Tee Pack x3", brand: "Planeta Fit", category: "franelas", gender: "caballeros", price: 30, sizes: APPAREL, colors: ["Negro", "Blanco", "Gris"], tags: [],
    description: "Tres franelas básicas de algodón. Corte regular." }),
  P({ value: "graphic-orbit", name: "Graphic Tee Órbita", brand: "Planeta Fit", category: "franelas", gender: "unisex", price: 25, sizes: ["S", "M", "L", "XL"], colors: ["Negro", "Blanco"], tags: ["nuevo"],
    description: "Estampado de la colección Urban Drop en la espalda." }),
  P({ value: "jordan-jumpman-tee", name: "Jumpman Tee", brand: "Jordan", category: "franelas", gender: "caballeros", offerNote: "Oferta en tallas S y XXL", offerSizes: ["S", "XXL"], price: 35, compareAt: 42, sizes: APPAREL, colors: ["Negro", "Rojo", "Blanco"], tags: ["oferta"],
    description: "Logo Jumpman bordado en el pecho." }),
  P({ value: "boxy-tee-rosa", name: "Boxy Tee Pastel", brand: "Planeta Fit", category: "franelas", gender: "damas", price: 24, sizes: ["XS", "S", "M", "L"], colors: ["Rosa", "Amarillo", "Blanco"], tags: [],
    description: "Corte cuadrado y corto, colores pastel." }),

  // TORSO · camisas
  P({ value: "flannel-check", name: "Flannel Cuadros", brand: "Planeta Fit", category: "camisas", gender: "unisex", price: 34, sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Rojo", "Verde", "Gris"], tags: ["recomendado"],
    description: "Franela de algodón cepillado. Para usar abierta sobre una oversize." }),
  P({ value: "button-up-cuban", name: "Camisa Cubana", brand: "Planeta Fit", category: "camisas", gender: "caballeros", price: 32, sizes: ["S", "M", "L", "XL"], colors: ["Negro", "Beige", "Blanco"], tags: ["nuevo"],
    description: "Cuello cubano, tela fresca de viscosa, manga corta." }),
  P({ value: "denim-overshirt", name: "Overshirt Denim", brand: "Levi's", category: "camisas", gender: "unisex", price: 55, sizes: ["S", "M", "L", "XL"], colors: ["Azul", "Negro"], tags: [],
    description: "Sobrecamisa de denim con bolsillos de parche." }),

  // DEPORTIVO · leggings, tops, shorts, sudaderas y conjuntos
  P({ value: "leggings-seamless", name: "Leggings Seamless", brand: "Planeta Fit", category: "leggings", gender: "damas", price: 29, sizes: ["XS", "S", "M", "L", "XL"], colors: ["Negro", "Rosa", "Gris"], tags: ["destacado"],
    description: "Sin costuras, tiro alto y compresión media. Ideal para el gym." }),
  P({ value: "top-deportivo", name: "Top Deportivo Flow", brand: "Adidas", category: "tops", gender: "damas", price: 26, sizes: ["XS", "S", "M", "L"], colors: ["Negro", "Blanco", "Verde"], tags: [],
    description: "Soporte medio, tela que seca rápido." }),
  P({ value: "short-running", name: "Short Running 5\"", brand: "Nike", category: "shorts", gender: "unisex", offerNote: "Oferta en todos los colores, tallas M y L", offerSizes: ["M", "L"], price: 32, compareAt: 38, sizes: APPAREL, colors: ["Negro", "Azul", "Naranja"], tags: ["oferta"],
    description: "Dri-FIT, malla interior y bolsillo trasero." }),
  P({ value: "hoodie-training", name: "Hoodie Training", brand: "Under Armour", category: "sudaderas", gender: "unisex", price: 58, sizes: APPAREL, colors: ["Negro", "Gris"], tags: ["recomendado"],
    description: "Felpa liviana, capucha ajustable y bolsillo canguro." }),
  P({ value: "conjunto-pista", name: "Conjunto de Pista Retro", brand: "Adidas", category: "conjuntos", gender: "unisex", price: 89, sizes: ["S", "M", "L", "XL"], colors: ["Negro", "Azul"], tags: ["nuevo"],
    description: "Chaqueta y pantalón con las 3 tiras. Tela de tricot." }),

  // CABEZA · gorras
  P({ value: "gorra-59fifty", name: "Gorra 59FIFTY Leones", brand: "New Era", category: "gorras", gender: "unisex", price: 40, sizes: ["7", "7 1/4", "7 1/2", "7 3/4"], colors: ["Negro", "Amarillo"], tags: ["destacado"],
    description: "Cerrada, visera plana. Edición fanático." }),
  P({ value: "trucker-planeta", name: "Trucker Planeta", brand: "Planeta Fit", category: "gorras", gender: "unisex", price: 18, sizes: U, colors: ["Negro", "Blanco", "Verde"], tags: [],
    description: "Malla trasera y broche ajustable." }),
  P({ value: "dad-hat", name: "Dad Hat Bordada", brand: "Planeta Fit", category: "gorras", gender: "damas", offerNote: "Oferta en todos los colores", price: 16, compareAt: 20, sizes: U, colors: ["Beige", "Negro", "Rosa"], tags: ["oferta"],
    description: "Visera curva, algodón lavado y logo bordado." }),

  // ACCESORIOS · joyería, cinturones, bolsos y relojes
  P({ value: "cadena-cubana", name: "Cadena Cubana Acero", brand: "Planeta Fit", category: "joyeria", gender: "unisex", price: 25, sizes: U, colors: ["Gris", "Amarillo"], tags: ["nuevo"],
    description: "Acero inoxidable 6 mm, no se oscurece." }),
  P({ value: "cinturon-hebilla", name: "Cinturón Hebilla Militar", brand: "Planeta Fit", category: "cinturones", gender: "unisex", price: 15, sizes: U, colors: ["Negro", "Verde"], tags: [],
    description: "Cinta de nylon con hebilla de rodillo." }),
  P({ value: "bolso-cruzado", name: "Bolso Cruzado", brand: "Nike", category: "bolsos", gender: "unisex", price: 30, sizes: U, colors: ["Negro"], tags: ["recomendado"],
    description: "Compacto, con cierre y correa ajustable." }),
  P({ value: "reloj-digital", name: "Reloj Digital Retro", brand: "Casio", category: "relojes", gender: "unisex", price: 45, sizes: U, colors: ["Gris", "Amarillo", "Negro"], tags: [],
    description: "Resistente al agua, luz, alarma y cronómetro." }),

  // OTROS · balones
  P({ value: "balon-futbol", name: "Balón de Fútbol Pro", brand: "Adidas", category: "balones", gender: "unisex", price: 35, sizes: ["5"], colors: ["Blanco"], tags: ["destacado"],
    description: "Termosellado, talla oficial 5." }),
  P({ value: "balon-basket", name: "Balón de Baloncesto", brand: "Spalding", category: "balones", gender: "unisex", price: 32, sizes: ["7"], colors: ["Naranja"], tags: [],
    description: "Goma compuesta para cancha interior y exterior. Talla 7." }),
  P({ value: "balon-futsal", name: "Balón Futsal", brand: "Puma", category: "balones", gender: "unisex", offerNote: "Hasta agotar existencias", price: 28, compareAt: 34, sizes: ["4"], colors: ["Amarillo", "Blanco"], tags: ["oferta"],
    description: "Bote bajo para fútbol sala. Talla 4." }),

  // CALZADO · medias
  P({ value: "medias-crew", name: "Medias Crew Pack x3", brand: "Nike", category: "medias", gender: "unisex", price: 18, sizes: ["S", "M", "L"], colors: ["Blanco", "Negro"], tags: ["recomendado"],
    description: "Algodón acolchado, altura media pantorrilla." }),
  P({ value: "medias-planeta", name: "Medias Planeta Logo", brand: "Planeta Fit", category: "medias", gender: "unisex", price: 7, sizes: U, colors: ["Blanco", "Negro", "Verde"], tags: [],
    description: "Logo tejido. Talla única 38–44." }),
  P({ value: "medias-tobilleras", name: "Tobilleras Pack x5", brand: "Puma", category: "medias", gender: "unisex", price: 15, sizes: ["S", "M", "L"], colors: ["Gris", "Negro"], tags: [],
    description: "Invisibles con silicón en el talón." }),

  // NUEVOS: DAMAS
  P({ value: "mom-jeans", name: "Mom Jeans Tiro Alto", brand: "Planeta Fit", category: "pantalones", gender: "damas", price: 36, sizes: ["XS", "S", "M", "L", "XL"], colors: ["Azul", "Negro"], tags: ["nuevo"],
    description: "Tiro alto, pierna recta y denim con un toque de elastano." }),
  P({ value: "crop-hoodie", name: "Crop Hoodie Planeta", brand: "Planeta Fit", category: "sudaderas", gender: "damas", price: 40, sizes: ["XS", "S", "M", "L"], colors: ["Rosa", "Gris", "Negro"], tags: ["destacado"],
    description: "Felpa suave, corte corto y capucha forrada." }),
  P({ value: "biker-short", name: "Biker Short", brand: "Nike", category: "shorts", gender: "damas", price: 20, compareAt: 24, sizes: ["XS", "S", "M", "L"], colors: ["Negro", "Gris"], tags: ["oferta"],
    offerNote: "Oferta en tallas S y M", offerSizes: ["S", "M"],
    description: "Licra de compresión media con cintura ancha." }),
  P({ value: "puma-mayze", name: "Mayze Plataforma", brand: "Puma", category: "zapatos", gender: "damas", price: 85, sizes: ["35", "36", "37", "38", "39", "40"], colors: ["Blanco", "Rosa"], tags: ["nuevo"],
    description: "Suela plataforma de 4 cm y capellada de piel." }),
  P({ value: "bucket-hat", name: "Bucket Hat Reversible", brand: "Planeta Fit", category: "gorras", gender: "unisex", price: 19, sizes: [ONE_SIZE], colors: ["Negro", "Beige"], tags: [],
    description: "Dos caras: lisa por fuera y estampada por dentro." }),

  // NUEVOS: NIÑOS
  P({ value: "kids-tee", name: "Franela Kids Planeta", brand: "Planeta Fit", category: "franelas", gender: "ninos", price: 15, sizes: KIDS, colors: ["Blanco", "Azul", "Amarillo"], tags: ["nuevo"],
    description: "Algodón suave con el logo del planeta al frente." }),
  P({ value: "kids-jogger", name: "Jogger Kids", brand: "Planeta Fit", category: "pantalones", gender: "ninos", price: 22, sizes: KIDS, colors: ["Gris", "Negro"], tags: [],
    description: "Felpa liviana, cintura elástica y puños en el tobillo." }),
  P({ value: "kids-short", name: "Short Kids Deportivo", brand: "Adidas", category: "shorts", gender: "ninos", price: 14, compareAt: 18, sizes: KIDS, colors: ["Azul", "Negro"], tags: ["oferta"],
    offerNote: "Oferta en tallas 4 a 8", offerSizes: ["4", "6", "8"],
    description: "Tela que seca rápido, ideal para el colegio y el parque." }),
  P({ value: "kids-court", name: "Court Kids", brand: "Nike", category: "zapatos", gender: "ninos", price: 45, sizes: KID_SHOES, colors: ["Blanco", "Azul"], tags: ["destacado"],
    description: "Cierre de velcro y suela que no marca el piso." }),
  P({ value: "kids-snapback", name: "Gorra Kids Snapback", brand: "Planeta Fit", category: "gorras", gender: "ninos", price: 12, sizes: [ONE_SIZE], colors: ["Negro", "Azul"], tags: [],
    description: "Broche ajustable para cabezas de 50 a 54 cm." }),
  P({ value: "kids-medias", name: "Medias Kids Pack x3", brand: "Puma", category: "medias", gender: "ninos", price: 9, sizes: ["28-31", "32-35"], colors: ["Blanco", "Gris"], tags: [],
    description: "Tres pares de algodón con refuerzo en talón y punta." })
]
