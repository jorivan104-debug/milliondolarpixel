import './About.css'
import Typography from './Typography'
import Spacer from './Spacer'

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about__wrapper">
          <div className="about__header">
            <div className="about__scrum-badge" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 2a10 10 0 0 1 0 20" />
                <path d="M2 12h20" />
              </svg>
              <span>Scrum</span>
            </div>
            <Spacer size="md" />
            <Typography as="h2" variant="h2" className="about__title">
              Sobre nosotros
            </Typography>
            <Spacer size="md" />
            <Typography as="p" variant="body-lg" className="about__subtitle">
              Somos un equipo de 5 ingenieros expertos en desarrollo. Trabajamos con metodología Scrum para entregar soluciones ágiles, iterativas y de alta calidad.
            </Typography>
            <Spacer size="lg" />
            <div className="about__puntos">
              <div className="about__punto">
                <span className="about__punto-num">5</span>
                <span>Ingenieros</span>
              </div>
              <div className="about__punto">
                <span className="about__punto-num">Scrum</span>
                <span>Metodología</span>
              </div>
              <div className="about__punto">
                <span className="about__punto-num">100%</span>
                <span>Enfoque calidad</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
