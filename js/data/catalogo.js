// catalogo.js
// Catálogo inicial de la demo. Al abrir la demo por primera vez se copia al
// localStorage (api.js) y desde ahí lo edita el encargado en /admin.
//
// Cada producto:
//   value       id único
//   sku         código (también sirve como "código de barras" en /vendedor)
//   name, brand, category, description
//   price       precio en $; compareAt = precio anterior (para ofertas)
//   sizes       tallas disponibles; colors = colores disponibles
//   stock       { "M-Negro": 5, "42-Blanco": 3, ... }  ← talla-color
//   tags        "nuevo" | "oferta" | "destacado" | "recomendado"
//   image       ruta opcional a una foto (assets/img/...). Sin foto se dibuja una tarjeta de color

import { sizes as APPAREL, shoeSizes as SHOES, ONE_SIZE } from "./data.js"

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
    description: rest.description,
    price: rest.price,
    compareAt: rest.compareAt ?? null,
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
  // ZAPATOS
  P({ value: "nike-air-force-1", name: "Air Force 1 '07", brand: "Nike", category: "zapatos", price: 120, sizes: S, colors: ["Blanco", "Negro"], tags: ["destacado", "recomendado"],
    description: "El clásico de la cancha a la calle. Piel, suela de goma y Air en el talón." }),
  P({ value: "nike-dunk-low", name: "Dunk Low Retro", brand: "Nike", category: "zapatos", price: 135, sizes: S, colors: ["Gris", "Verde", "Azul"], tags: ["nuevo", "destacado"],
    description: "Bloques de color retro, perfil bajo y acolchado en el tobillo." }),
  P({ value: "adidas-samba", name: "Samba OG", brand: "Adidas", category: "zapatos", price: 110, sizes: S, colors: ["Blanco", "Negro"], tags: ["recomendado"],
    description: "Silueta de fútbol sala de los 50 con puntera de ante y suela de goma." }),
  P({ value: "adidas-forum-low", name: "Forum Low", brand: "Adidas", category: "zapatos", price: 95, compareAt: 115, sizes: S, colors: ["Blanco", "Azul"], tags: ["oferta"],
    description: "Correa en el tobillo, estilo básquet ochentero." }),
  P({ value: "puma-suede", name: "Suede Classic XXI", brand: "Puma", category: "zapatos", price: 75, sizes: S, colors: ["Negro", "Rojo", "Azul"], tags: [],
    description: "Ante suave con la Formstrip de siempre. Cómodo para todo el día." }),
  P({ value: "puma-rs-x", name: "RS-X Efekt", brand: "Puma", category: "zapatos", price: 90, compareAt: 110, sizes: S, colors: ["Blanco", "Gris"], tags: ["oferta"],
    description: "Chunky sneaker con amortiguación RS y mezcla de materiales." }),
  P({ value: "nb-550", name: "550", brand: "New Balance", category: "zapatos", price: 125, sizes: S, colors: ["Blanco", "Verde"], tags: ["nuevo"],
    description: "El regreso del básquet del 89. Piel premium y perfil limpio." }),

  // PANTALONES
  P({ value: "jean-baggy", name: "Jean Baggy 90s", brand: "Planeta Fit", category: "pantalones", price: 38, sizes: ["S", "M", "L", "XL"], colors: ["Azul", "Negro"], tags: ["destacado"],
    description: "Corte ancho, tiro medio, denim rígido de 13 oz con lavado vintage." }),
  P({ value: "jogger-fleece", name: "Jogger Fleece Tech", brand: "Nike", category: "pantalones", price: 65, sizes: APPAREL, colors: ["Negro", "Gris"], tags: ["recomendado"],
    description: "Tela técnica liviana, puños ajustados y bolsillo con cierre." }),
  P({ value: "cargo-ripstop", name: "Cargo Ripstop", brand: "Planeta Fit", category: "pantalones", price: 42, sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Verde", "Beige", "Negro"], tags: ["nuevo"],
    description: "Seis bolsillos, tela ripstop y ajuste en el tobillo con cordón." }),
  P({ value: "short-denim", name: "Short Denim Jorts", brand: "Planeta Fit", category: "pantalones", price: 28, sizes: ["S", "M", "L", "XL"], colors: ["Azul"], tags: [],
    description: "Largo bajo la rodilla, como en los 2000." }),

  // FRANELAS
  P({ value: "oversize-planeta", name: "Oversize Planeta Logo", brand: "Planeta Fit", category: "franelas", price: 22, sizes: APPAREL, colors: ["Negro", "Blanco", "Verde"], tags: ["destacado", "recomendado"],
    description: "Algodón peinado 240 g, hombro caído y logo en serigrafía." }),
  P({ value: "basic-tee", name: "Basic Tee Pack x3", brand: "Planeta Fit", category: "franelas", price: 30, sizes: APPAREL, colors: ["Negro", "Blanco", "Gris"], tags: [],
    description: "Tres franelas básicas de algodón. Corte regular." }),
  P({ value: "graphic-orbit", name: "Graphic Tee Órbita", brand: "Planeta Fit", category: "franelas", price: 25, sizes: ["S", "M", "L", "XL"], colors: ["Negro", "Blanco"], tags: ["nuevo"],
    description: "Estampado de la colección Urban Drop en la espalda." }),
  P({ value: "jordan-jumpman-tee", name: "Jumpman Tee", brand: "Jordan", category: "franelas", price: 35, compareAt: 42, sizes: APPAREL, colors: ["Negro", "Rojo", "Blanco"], tags: ["oferta"],
    description: "Logo Jumpman bordado en el pecho." }),
  P({ value: "boxy-tee-rosa", name: "Boxy Tee Pastel", brand: "Planeta Fit", category: "franelas", price: 24, sizes: ["XS", "S", "M", "L"], colors: ["Rosa", "Amarillo", "Blanco"], tags: [],
    description: "Corte cuadrado y corto, colores pastel." }),

  // CAMISAS
  P({ value: "flannel-check", name: "Flannel Cuadros", brand: "Planeta Fit", category: "camisas", price: 34, sizes: ["S", "M", "L", "XL", "XXL"], colors: ["Rojo", "Verde", "Gris"], tags: ["recomendado"],
    description: "Franela de algodón cepillado. Para usar abierta sobre una oversize." }),
  P({ value: "button-up-cuban", name: "Camisa Cubana", brand: "Planeta Fit", category: "camisas", price: 32, sizes: ["S", "M", "L", "XL"], colors: ["Negro", "Beige", "Blanco"], tags: ["nuevo"],
    description: "Cuello cubano, tela fresca de viscosa, manga corta." }),
  P({ value: "denim-overshirt", name: "Overshirt Denim", brand: "Levi's", category: "camisas", price: 55, sizes: ["S", "M", "L", "XL"], colors: ["Azul", "Negro"], tags: [],
    description: "Sobrecamisa de denim con bolsillos de parche." }),

  // ROPA DEPORTIVA
  P({ value: "leggings-seamless", name: "Leggings Seamless", brand: "Planeta Fit", category: "deportiva", price: 29, sizes: ["XS", "S", "M", "L", "XL"], colors: ["Negro", "Rosa", "Gris"], tags: ["destacado"],
    description: "Sin costuras, tiro alto y compresión media. Ideal para el gym." }),
  P({ value: "top-deportivo", name: "Top Deportivo Flow", brand: "Adidas", category: "deportiva", price: 26, sizes: ["XS", "S", "M", "L"], colors: ["Negro", "Blanco", "Verde"], tags: [],
    description: "Soporte medio, tela que seca rápido." }),
  P({ value: "short-running", name: "Short Running 5\"", brand: "Nike", category: "deportiva", price: 32, compareAt: 38, sizes: APPAREL, colors: ["Negro", "Azul", "Naranja"], tags: ["oferta"],
    description: "Dri-FIT, malla interior y bolsillo trasero." }),
  P({ value: "hoodie-training", name: "Hoodie Training", brand: "Under Armour", category: "deportiva", price: 58, sizes: APPAREL, colors: ["Negro", "Gris"], tags: ["recomendado"],
    description: "Felpa liviana, capucha ajustable y bolsillo canguro." }),
  P({ value: "conjunto-pista", name: "Conjunto de Pista Retro", brand: "Adidas", category: "deportiva", price: 89, sizes: ["S", "M", "L", "XL"], colors: ["Negro", "Azul"], tags: ["nuevo"],
    description: "Chaqueta y pantalón con las 3 tiras. Tela de tricot." }),

  // GORRAS
  P({ value: "gorra-59fifty", name: "Gorra 59FIFTY Leones", brand: "New Era", category: "gorras", price: 40, sizes: ["7", "7 1/4", "7 1/2", "7 3/4"], colors: ["Negro", "Amarillo"], tags: ["destacado"],
    description: "Cerrada, visera plana. Edición fanático." }),
  P({ value: "trucker-planeta", name: "Trucker Planeta", brand: "Planeta Fit", category: "gorras", price: 18, sizes: U, colors: ["Negro", "Blanco", "Verde"], tags: [],
    description: "Malla trasera y broche ajustable." }),
  P({ value: "dad-hat", name: "Dad Hat Bordada", brand: "Planeta Fit", category: "gorras", price: 16, compareAt: 20, sizes: U, colors: ["Beige", "Negro", "Rosa"], tags: ["oferta"],
    description: "Visera curva, algodón lavado y logo bordado." }),

  // ACCESORIOS
  P({ value: "cadena-cubana", name: "Cadena Cubana Acero", brand: "Planeta Fit", category: "accesorios", price: 25, sizes: U, colors: ["Gris", "Amarillo"], tags: ["nuevo"],
    description: "Acero inoxidable 6 mm, no se oscurece." }),
  P({ value: "cinturon-hebilla", name: "Cinturón Hebilla Militar", brand: "Planeta Fit", category: "accesorios", price: 15, sizes: U, colors: ["Negro", "Verde"], tags: [],
    description: "Cinta de nylon con hebilla de rodillo." }),
  P({ value: "bolso-cruzado", name: "Bolso Cruzado", brand: "Nike", category: "accesorios", price: 30, sizes: U, colors: ["Negro"], tags: ["recomendado"],
    description: "Compacto, con cierre y correa ajustable." }),
  P({ value: "reloj-digital", name: "Reloj Digital Retro", brand: "Casio", category: "accesorios", price: 45, sizes: U, colors: ["Gris", "Amarillo", "Negro"], tags: [],
    description: "Resistente al agua, luz, alarma y cronómetro." }),

  // BALONES
  P({ value: "balon-futbol", name: "Balón de Fútbol Pro", brand: "Adidas", category: "balones", price: 35, sizes: ["5"], colors: ["Blanco"], tags: ["destacado"],
    description: "Termosellado, talla oficial 5." }),
  P({ value: "balon-basket", name: "Balón de Baloncesto", brand: "Spalding", category: "balones", price: 32, sizes: ["7"], colors: ["Naranja"], tags: [],
    description: "Goma compuesta para cancha interior y exterior. Talla 7." }),
  P({ value: "balon-futsal", name: "Balón Futsal", brand: "Puma", category: "balones", price: 28, compareAt: 34, sizes: ["4"], colors: ["Amarillo", "Blanco"], tags: ["oferta"],
    description: "Bote bajo para fútbol sala. Talla 4." }),

  // MEDIAS
  P({ value: "medias-crew", name: "Medias Crew Pack x3", brand: "Nike", category: "medias", price: 18, sizes: ["S", "M", "L"], colors: ["Blanco", "Negro"], tags: ["recomendado"],
    description: "Algodón acolchado, altura media pantorrilla." }),
  P({ value: "medias-planeta", name: "Medias Planeta Logo", brand: "Planeta Fit", category: "medias", price: 7, sizes: U, colors: ["Blanco", "Negro", "Verde"], tags: [],
    description: "Logo tejido. Talla única 38–44." }),
  P({ value: "medias-tobilleras", name: "Tobilleras Pack x5", brand: "Puma", category: "medias", price: 15, sizes: ["S", "M", "L"], colors: ["Gris", "Negro"], tags: [],
    description: "Invisibles con silicón en el talón." })
]
