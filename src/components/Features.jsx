import './Features.css'
import Card from './Card'
import Typography from './Typography'
import Spacer from './Spacer'
import Icon from './Icon'

// Helper para obtener rutas de iconos
function getIconPath(filename) {
  try {
    return new URL(`../assets/icons/${filename}`, import.meta.url).href
  } catch {
    // Si falla, retornar null para usar el fallback
    return null
  }
}

function Features() {
  const features = [
    {
      title: 'IA aplicada al proceso',
      description: 'Inteligencia artificial integrada en cada etapa, no como adorno sino como herramienta fundamental para acelerar el desarrollo.',
      icon: '🧠',
      iconPath: getIconPath('ia.svg') // Ajusta el nombre del archivo según tus iconos
    },
    {
      title: 'Metodologías claras',
      description: 'Procesos definidos y transparentes. Sabemos exactamente qué hacer en cada fase del proyecto.',
      icon: '⚙️',
      iconPath: getIconPath('metodologia.svg')
    },
    {
      title: 'Resultados en semanas',
      description: 'No prometemos meses de espera. Entregamos aplicaciones funcionales en semanas, no meses.',
      icon: '⚡',
      iconPath: getIconPath('velocidad.svg')
    },
    {
      title: 'Lenguaje técnico entendible',
      description: 'Comunicamos conceptos complejos de forma clara. Tecnología accesible para decisiones de negocio.',
      icon: '💬',
      iconPath: getIconPath('comunicacion.svg')
    },
    {
      title: 'Tecnología confiable',
      description: 'Usamos herramientas probadas y estables. No experimentamos con tu proyecto.',
      icon: '🛡️',
      iconPath: getIconPath('confianza.svg')
    },
    {
      title: 'Velocidad sin perder calidad',
      description: 'Rapidez en la ejecución sin comprometer la excelencia técnica ni la robustez de la solución.',
      icon: '🎯',
      iconPath: getIconPath('calidad.svg')
    }
  ]

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="features__header">
          <Typography as="h2" variant="h2" className="features__title">
            Diferenciales reales
          </Typography>
          <Spacer size="md" />
          <Typography as="p" variant="body-lg" className="features__subtitle">
            No vendemos humo. Entregamos resultados con tecnología confiable y metodologías probadas.
          </Typography>
        </div>
        <Spacer size="4xl" />
        <div className="features__grid">
          {features.map((feature, index) => (
            <Card key={index} variant="metallic" className="features__card">
              <div className="features__icon">
                <Icon 
                  src={feature.iconPath} 
                  alt={feature.title}
                  fallback={feature.icon}
                />
              </div>
              <Spacer size="lg" />
              <Typography as="h3" variant="h4" weight="semibold" className="features__card-title">
                {feature.title}
              </Typography>
              <Spacer size="sm" />
              <Typography variant="body" className="features__card-description">
                {feature.description}
              </Typography>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
