import './Hero.css'
import Button from './Button'
import Typography from './Typography'
import Spacer from './Spacer'

function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero__content">
          <Typography as="h1" variant="h1" className="hero__title">
            Soluciones web que impulsan tu negocio
          </Typography>
          <Spacer size="lg" />
          <Typography as="p" variant="body-lg" className="hero__subtitle">
            Aplicaciones, páginas web, integraciones y más.
            <br />
            No improvisa. No promete de más. Entrega.
          </Typography>
          <Spacer size="xl" />
          <div className="hero__cta">
            <a href="#contact">
              <Button variant="primary" size="lg">
                Comenzar proyecto
              </Button>
            </a>
            <a href="#features">
              <Button variant="secondary" size="lg">
                Ver características
              </Button>
            </a>
          </div>
          <Spacer size="3xl" />
          <div className="hero__stats">
            <div className="hero__stat">
              <Typography as="div" variant="h3" weight="semibold" className="hero__stat-number">
                Días
              </Typography>
              <Typography variant="small" className="hero__stat-label">
                Según complejidad
              </Typography>
            </div>
            <div className="hero__divider" />
            <div className="hero__stat">
              <Typography as="div" variant="h3" weight="semibold" className="hero__stat-number">
                IA aplicada
              </Typography>
              <Typography variant="small" className="hero__stat-label">
                No como adorno
              </Typography>
            </div>
            <div className="hero__divider" />
            <div className="hero__stat">
              <Typography as="div" variant="h3" weight="semibold" className="hero__stat-number">
                Tecnología
              </Typography>
              <Typography variant="small" className="hero__stat-label">
                Confiable, no experimental
              </Typography>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
