import './Comparativa.css'
import Typography from './Typography'
import Spacer from './Spacer'
import { useInView } from '../hooks/useInView'

function Comparativa() {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const sinAppSprint = [
    'Tiempos largos e impredecibles',
    'Incertidumbre en fechas y alcance',
    'Costos ocultos y sorpresas',
    'Equipos improvisados o freelance disperso',
    'Tecnología experimental en producción',
  ]

  const conAppSprint = [
    'Entregas en días, según complejidad',
    'Proceso claro con Scrum',
    'Transparencia total en tiempos y costos',
    '5 ingenieros expertos dedicados',
    'Metodología Scrum, IA integrada',
  ]

  return (
    <section ref={ref} id="comparativa" className={`comparativa section-animate ${inView ? 'section-in-view' : ''}`}>
      <div className="container">
        <div className="comparativa__header">
          <Typography as="h2" variant="h2" className="comparativa__title">
            La diferencia
          </Typography>
          <Spacer size="md" />
          <Typography as="p" variant="body-lg" className="comparativa__subtitle">
            ¿Por qué trabajar con AppSprint?
          </Typography>
        </div>
        <Spacer size="4xl" />
        <div className="comparativa__grid">
          <div className="comparativa__column comparativa__column--sin">
            <Typography as="h3" variant="h4" weight="semibold" className="comparativa__column-title">
              Sin AppSprint
            </Typography>
            <ul className="comparativa__list">
              {sinAppSprint.map((item, i) => (
                <li key={i} className="comparativa__item">
                  <span className="comparativa__bullet">—</span>
                  <Typography variant="body">{item}</Typography>
                </li>
              ))}
            </ul>
          </div>
          <div className="comparativa__column comparativa__column--con">
            <Typography as="h3" variant="h4" weight="semibold" className="comparativa__column-title">
              Con AppSprint
            </Typography>
            <ul className="comparativa__list">
              {conAppSprint.map((item, i) => (
                <li key={i} className="comparativa__item">
                  <span className="comparativa__bullet">✓</span>
                  <Typography variant="body">{item}</Typography>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Comparativa
