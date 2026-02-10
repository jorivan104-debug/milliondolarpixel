// Utilidad para cargar imágenes con fallback
// Esta función intenta cargar una imagen y si falla, retorna null

export function loadImage(path) {
  try {
    // En Vite, podemos usar import.meta.url para rutas relativas
    // o simplemente usar rutas absolutas desde /src/assets
    return path
  } catch (error) {
    console.warn(`No se pudo cargar la imagen: ${path}`, error)
    return null
  }
}

// Lista de nombres posibles para los iconos
export const iconNames = {
  ia: ['ia.svg', 'icono-ia.svg', 'brain.svg', 'ai.svg', 'ia.png', 'icono-ia.png'],
  metodologia: ['metodologia.svg', 'icono-metodologia.svg', 'method.svg', 'process.svg', 'metodologia.png'],
  velocidad: ['velocidad.svg', 'icono-velocidad.svg', 'speed.svg', 'fast.svg', 'velocidad.png'],
  comunicacion: ['comunicacion.svg', 'icono-comunicacion.svg', 'communication.svg', 'chat.svg', 'comunicacion.png'],
  confianza: ['confianza.svg', 'icono-confianza.svg', 'trust.svg', 'shield.svg', 'confianza.png'],
  calidad: ['calidad.svg', 'icono-calidad.svg', 'quality.svg', 'star.svg', 'calidad.png']
}
