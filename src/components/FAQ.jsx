import { useState } from 'react'
import './FAQ.css'
import Typography from './Typography'
import Spacer from './Spacer'
import { useInView } from '../hooks/useInView'

const faqs = [
  {
    question: '¿En cuánto tiempo puedo tener mi solución lista?',
    answer: 'Depende de la complejidad del proyecto. Trabajamos en sprints cortos y entregamos en días, no meses. En la videollamada inicial definimos un rango de tiempo realista.'
  },
  {
    question: '¿Qué incluye el proceso?',
    answer: 'Análisis y definición de alcance, diseño y planificación, desarrollo con IA integrada, y entrega con documentación y soporte inicial. Todo siguiendo metodología Scrum.'
  },
  {
    question: '¿Qué tipo de soluciones desarrollan?',
    answer: 'Aplicaciones móviles, páginas web, plataformas, integraciones entre sistemas y más. Si tiene código o datos, trabajamos sobre lo que ya tienes.'
  },
  {
    question: '¿Cómo es la comunicación durante el proyecto?',
    answer: 'Comunicación clara y continua. Coordinamos videollamadas y usamos canales ágiles para mantenerte informado en cada etapa.'
  },
  {
    question: '¿Qué tecnologías utilizan?',
    answer: 'Usamos tecnologías probadas y estables. No experimentamos con tu proyecto; elegimos el stack según las necesidades de cada solución.'
  },
  {
    question: '¿Ofrecen soporte después de la entrega?',
    answer: 'Sí. La entrega incluye documentación y soporte inicial. Podemos definir mantenimiento o nuevas fases según lo que necesites.'
  }
]

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <section ref={ref} id="faq" className={`faq section-animate ${inView ? 'section-in-view' : ''}`}>
      <div className="container">
        <div className="faq__header">
          <Typography as="h2" variant="h2" className="faq__title">
            Preguntas frecuentes
          </Typography>
          <Spacer size="md" />
          <Typography as="p" variant="body-lg" className="faq__subtitle">
            Resolvemos las dudas más comunes sobre nuestro proceso.
          </Typography>
        </div>
        <Spacer size="4xl" />
        <div className="faq__list">
          {faqs.map((item, index) => (
            <div
              key={index}
              className={`faq__item ${openIndex === index ? 'faq__item--open' : ''}`}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              <div className="faq__question">
                <Typography variant="body" weight="medium">
                  {item.question}
                </Typography>
                <span className="faq__icon">{openIndex === index ? '−' : '+'}</span>
              </div>
              {openIndex === index && (
                <div className="faq__answer">
                  <Typography variant="body">{item.answer}</Typography>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
