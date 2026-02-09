/**
 * Datos de los bloques de píxeles vendidos.
 * 
 * Cada bloque tiene:
 *   - id: Identificador único
 *   - x: Posición X en la cuadrícula (columna, 0-99)
 *   - y: Posición Y en la cuadrícula (fila, 0-99)
 *   - width: Ancho en celdas (mínimo 1, equivale a 10px reales)
 *   - height: Alto en celdas (mínimo 1, equivale a 10px reales)
 *   - title: Nombre/título del anunciante
 *   - url: URL de destino al hacer clic
 *   - imageUrl: URL de la imagen del bloque (o null para usar color)
 *   - color: Color de fondo (se usa si no hay imageUrl)
 *   - owner: Nombre del comprador
 *   - date: Fecha de compra
 * 
 * Las coordenadas (x, y) se refieren a la esquina superior izquierda del bloque
 * en la cuadrícula de 100x100 celdas.
 */

const PIXEL_BLOCKS = [
  {
    id: 1,
    x: 2,
    y: 2,
    width: 3,
    height: 3,
    title: "Google",
    url: "https://www.google.com",
    imageUrl: "https://logo.clearbit.com/google.com",
    color: "#4285F4",
    owner: "Google Inc.",
    date: "2026-01-15"
  },
  {
    id: 2,
    x: 10,
    y: 5,
    width: 4,
    height: 2,
    title: "GitHub",
    url: "https://github.com",
    imageUrl: "https://logo.clearbit.com/github.com",
    color: "#24292e",
    owner: "GitHub Inc.",
    date: "2026-01-20"
  },
  {
    id: 3,
    x: 20,
    y: 1,
    width: 5,
    height: 3,
    title: "Wikipedia",
    url: "https://www.wikipedia.org",
    imageUrl: "https://logo.clearbit.com/wikipedia.org",
    color: "#636466",
    owner: "Wikimedia Foundation",
    date: "2026-02-01"
  },
  {
    id: 4,
    x: 30,
    y: 8,
    width: 3,
    height: 3,
    title: "Stack Overflow",
    url: "https://stackoverflow.com",
    imageUrl: "https://logo.clearbit.com/stackoverflow.com",
    color: "#F48024",
    owner: "Stack Exchange Inc.",
    date: "2026-02-03"
  },
  {
    id: 5,
    x: 45,
    y: 3,
    width: 6,
    height: 4,
    title: "Mozilla Firefox",
    url: "https://www.mozilla.org",
    imageUrl: "https://logo.clearbit.com/mozilla.org",
    color: "#FF7139",
    owner: "Mozilla Foundation",
    date: "2026-02-05"
  },
  {
    id: 6,
    x: 60,
    y: 10,
    width: 2,
    height: 2,
    title: "Reddit",
    url: "https://www.reddit.com",
    imageUrl: "https://logo.clearbit.com/reddit.com",
    color: "#FF4500",
    owner: "Reddit Inc.",
    date: "2026-02-06"
  },
  {
    id: 7,
    x: 5,
    y: 15,
    width: 4,
    height: 3,
    title: "YouTube",
    url: "https://www.youtube.com",
    imageUrl: "https://logo.clearbit.com/youtube.com",
    color: "#FF0000",
    owner: "Google LLC",
    date: "2026-02-07"
  },
  {
    id: 8,
    x: 70,
    y: 5,
    width: 5,
    height: 5,
    title: "Amazon",
    url: "https://www.amazon.com",
    imageUrl: "https://logo.clearbit.com/amazon.com",
    color: "#FF9900",
    owner: "Amazon.com Inc.",
    date: "2026-02-07"
  },
  {
    id: 9,
    x: 85,
    y: 20,
    width: 3,
    height: 2,
    title: "Twitter / X",
    url: "https://x.com",
    imageUrl: "https://logo.clearbit.com/x.com",
    color: "#000000",
    owner: "X Corp.",
    date: "2026-02-08"
  },
  {
    id: 10,
    x: 40,
    y: 40,
    width: 4,
    height: 4,
    title: "Spotify",
    url: "https://www.spotify.com",
    imageUrl: "https://logo.clearbit.com/spotify.com",
    color: "#1DB954",
    owner: "Spotify AB",
    date: "2026-02-08"
  }
];

// Configuración del grid
const GRID_CONFIG = {
  cols: 100,          // Columnas de la cuadrícula
  rows: 100,          // Filas de la cuadrícula
  cellSize: 10,       // Tamaño de cada celda en píxeles CSS
  totalPixels: 1000000, // Total de píxeles (100*10 * 100*10)
  pricePerPixel: 1    // Precio por píxel en dólares
};
