import { useState } from 'react'
import './Contact.css'
import Button from './Button'
import Typography from './Typography'
import Spacer from './Spacer'
import { FORM_ENDPOINT } from '../config/formspree'

function Contact() {
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    const form = e.target
    const formData = new FormData(form)
    formData.append('_subject', `Contacto AppSprint: ${formData.get('subject') || 'Nuevo mensaje'}`)
    formData.append('_captcha', 'false')
    formData.append('_template', 'table')

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: { Accept: 'application/json' }
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
        setErrorMessage(data.message || 'Hubo un error al enviar. Intenta de nuevo.')
      }
    } catch (err) {
      setStatus('error')
      setErrorMessage('No se pudo enviar. Revisa tu conexión e intenta de nuevo.')
    }
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact__wrapper">
          <div className="contact__header">
            <Typography as="h2" variant="h2" className="contact__title">
              Hablemos de tu proyecto
            </Typography>
            <Spacer size="md" />
            <Typography as="p" variant="body-lg" className="contact__subtitle">
              Cuéntanos tu idea. Sin compromiso. Respondemos en menos de 24 horas.
            </Typography>
          </div>
          <Spacer size="3xl" />
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__row">
              <div className="contact__field">
                <label htmlFor="name" className="contact__label">
                  <Typography variant="small" weight="medium">Nombre</Typography>
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Tu nombre"
                  className="contact__input"
                  disabled={status === 'loading'}
                />
              </div>
              <div className="contact__field">
                <label htmlFor="email" className="contact__label">
                  <Typography variant="small" weight="medium">Correo electrónico</Typography>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="tu@correo.com"
                  className="contact__input"
                  disabled={status === 'loading'}
                />
              </div>
            </div>
            <Spacer size="lg" />
            <div className="contact__field">
              <label htmlFor="subject" className="contact__label">
                <Typography variant="small" weight="medium">Asunto</Typography>
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                placeholder="¿En qué podemos ayudarte?"
                className="contact__input"
                disabled={status === 'loading'}
              />
            </div>
            <Spacer size="lg" />
            <div className="contact__field">
              <label htmlFor="message" className="contact__label">
                <Typography variant="small" weight="medium">Mensaje</Typography>
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Describe tu proyecto o idea..."
                className="contact__input contact__textarea"
                disabled={status === 'loading'}
              />
            </div>
            <Spacer size="xl" />
            {status === 'success' && (
              <div className="contact__message contact__message--success">
                <Typography variant="body" weight="medium">
                  Mensaje enviado. Nos pondremos en contacto pronto.
                </Typography>
              </div>
            )}
            {status === 'error' && (
              <div className="contact__message contact__message--error">
                <Typography variant="body" weight="medium">
                  {errorMessage}
                </Typography>
              </div>
            )}
            {(status === 'success' || status === 'error') && <Spacer size="lg" />}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              disabled={status === 'loading'}
              className="contact__submit"
            >
              {status === 'loading' ? 'Enviando...' : 'Enviar mensaje'}
            </Button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
