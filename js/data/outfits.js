// outfits.js
// Outfits armados con productos del catálogo. Una pieza por parte del cuerpo:
//   torso, piernas y calzado son obligatorias; cabeza y medias son opcionales.
// Cada pieza es el "value" de un producto de catalogo.js. api.js comprueba que el
// producto exista, no esté agotado y sea de la sección correcta; si una pieza
// obligatoria falla, ese outfit no se muestra.

export const outfits = [
  {
    id: "urban-drop",
    name: "Urban Drop",
    gender: "unisex",
    description: "La colección nueva de pies a cabeza: gráfica en la espalda, cargo y Dunk retro.",
    pieces: { cabeza: "trucker-planeta", torso: "graphic-orbit", piernas: "cargo-ripstop", calzado: "nike-dunk-low", medias: "medias-crew" }
  },
  {
    id: "clasico-90s",
    name: "Clásico 90s",
    gender: "caballeros",
    description: "Flannel abierta, jean ancho y Air Force blancos. No falla.",
    pieces: { cabeza: "gorra-59fifty", torso: "flannel-check", piernas: "jean-baggy", calzado: "nike-air-force-1", medias: "medias-planeta" }
  },
  {
    id: "gym-to-street",
    name: "Gym to Street",
    gender: "damas",
    description: "Del entrenamiento al café sin cambiarte: top, leggings y plataforma.",
    pieces: { cabeza: "dad-hat", torso: "top-deportivo", piernas: "leggings-seamless", calzado: "puma-mayze", medias: "medias-tobilleras" }
  },
  {
    id: "verano-cubano",
    name: "Verano Cubano",
    gender: "caballeros",
    description: "Fresco para el calor de Barquisimeto: camisa cubana, jorts y Samba.",
    pieces: { cabeza: "bucket-hat", torso: "button-up-cuban", piernas: "short-denim", calzado: "adidas-samba" }
  },
  {
    id: "mini-planeta",
    name: "Mini Planeta",
    gender: "ninos",
    description: "Para los más pequeños: cómodo para el colegio y para el parque.",
    pieces: { cabeza: "kids-snapback", torso: "kids-tee", piernas: "kids-jogger", calzado: "kids-court", medias: "kids-medias" }
  }
]
