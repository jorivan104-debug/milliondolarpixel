import './Header.css'
import Button from './Button'
import Typography from './Typography'
import { useSectionObserver } from '../hooks/useSectionObserver'
import logoImg from '../../multimedia/Logofondotransparente.png'

function Header() {
  const activeSection = useSectionObserver()

  const linkClass = (id) => `header__link ${activeSection === id ? 'header__link--active' : ''}`

  return (
    <header className="header">
      <div className="container">
        <nav className="header__nav">
          <a href="#" className="header__logo">
            <img src={logoImg} alt="AppSprint" className="header__logo-img" />
          </a>
          <div className="header__menu">
            <a href="#comparativa" className={linkClass('comparativa')}>
              <Typography variant="small" weight="medium">
                Comparativa
              </Typography>
            </a>
            <a href="#features" className={linkClass('features')}>
              <Typography variant="small" weight="medium">
                Características
              </Typography>
            </a>
            <a href="#process" className={linkClass('process')}>
              <Typography variant="small" weight="medium">
                Proceso
              </Typography>
            </a>
            <a href="#about" className={linkClass('about')}>
              <Typography variant="small" weight="medium">
                Nosotros
              </Typography>
            </a>
            <a href="#faq" className={linkClass('faq')}>
              <Typography variant="small" weight="medium">
                FAQ
              </Typography>
            </a>
            <a href="#contact" className={linkClass('contact')}>
              <Typography variant="small" weight="medium">
                Contacto
              </Typography>
            </a>
            <a href="#contact">
              <Button variant="primary" size="sm">
                Comenzar
              </Button>
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
