// artículos del blog, datos fijos de ejemplo

export const articulosBlog = [
  {
    id: 'top-perifericos-2026',
    titulo: 'Los 5 periféricos que todo gamer necesita en 2026',
    resumen:
      'Desde mouses de alta precisión hasta teclados mecánicos silenciosos: te contamos qué mirar antes de comprar.',
    contenido:
      'Elegir los periféricos correctos puede marcar la diferencia entre ganar o perder esa partida clave. En esta guía repasamos mouse, teclado, audífonos, mousepad y silla: qué características priorizar según el tipo de juego que más disfrutas (FPS, MOBA, estrategia o casual) y qué rango de precio es razonable para cada categoría en el mercado chileno.',
    fecha: '2026-08-12',
    imagen: '/img/MS001.jpg',
    categoria: 'Guías de compra',
  },
  {
    id: 'setup-optimo-poco-espacio',
    titulo: 'Cómo armar un setup gamer óptimo con poco espacio',
    resumen:
      'No necesitas una habitación entera para tener un setup increíble. Aquí van nuestros tips de organización.',
    contenido:
      'Vivir en un espacio reducido no es excusa para no tener un buen setup. Con soportes verticales, monitores curvos y una silla compacta puedes lograr un rincón gamer cómodo y funcional. Te mostramos ejemplos reales de nuestra comunidad y cómo distribuyeron cada elemento.',
    fecha: '2026-07-28',
    imagen: '/img/SG001.jpg',
    categoria: 'Tips',
  },
  {
    id: 'juegos-de-mesa-para-grupos',
    titulo: '5 juegos de mesa ideales para jugar en grupo',
    resumen: 'El gaming no es solo digital. Estos juegos de mesa son perfectos para una junta con amigos.',
    contenido:
      'Catan, Carcassonne y otros clásicos siguen siendo una excelente opción para las juntas presenciales. Te contamos la dinámica de cada uno, cuántos jugadores necesitas y por qué son un éxito seguro en cualquier reunión.',
    fecha: '2026-06-15',
    imagen: '/img/JM001.jpg',
    categoria: 'Comunidad',
  },
]

export function buscarArticulo(id) {
  return articulosBlog.find((a) => a.id === id)
}

// "2026-08-12" -> "12 de agosto de 2026"
export function formatearFecha(fechaISO) {
  const fecha = new Date(fechaISO + 'T00:00:00')
  return fecha.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' })
}
