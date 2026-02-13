import './Process.css'
import { useInView } from '../hooks/useInView'
import Typography from './Typography'
import Spacer from './Spacer'

function Process() {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const steps = [
    {
      number: '01',
      title: 'Contacto y análisis',
      description: 'Llena el formulario, coordinamos una videollamada y hablamos de tu proyecto y los términos.'
    },
    {
      number: '02',
      title: 'Diseño y planificación',
      description: 'Definimos la arquitectura técnica y UX, junto con el plan de trabajo y entregables.'
    },
    {
      number: '03',
      title: 'Desarrollo',
      description: 'Construcción de tu solución con IA integrada. Iteraciones y ajustes en el camino.'
    },
    {
      number: '04',
      title: 'Entrega',
      description: 'Solución desplegada y funcionando. Documentación y soporte inicial. Resultados en días, no meses.'
    }
  ]

  return (
    <section ref={ref} id="process" className={`process section-animate ${inView ? 'section-in-view' : ''}`}>
      <div className="container">
        <div className="process__header">
          <Typography as="h2" variant="h2" className="process__title">
            De la idea a tu solución en pocos pasos
          </Typography>
          <Spacer size="md" />
          <Typography as="p" variant="body-lg" className="process__subtitle">
            Un proceso claro y ágil. Sin sorpresas.
          </Typography>
        </div>
        <Spacer size="4xl" />
        <div className="process__steps">
          {steps.map((step, index) => (
            <div key={index} className="process__step">
              <div className="process__number">{step.number}</div>
              <div className="process__content">
                <Typography as="h3" variant="h4" weight="semibold" className="process__step-title">
                  {step.title}
                </Typography>
                <Spacer size="sm" />
                <Typography variant="body" className="process__step-description">
                  {step.description}
                </Typography>
              </div>
              {index < steps.length - 1 && <div className="process__connector" aria-hidden="true" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
