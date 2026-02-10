import './Header.css'
import Button from './Button'
import Typography from './Typography'

function Header() {
  return (
    <header className="header">
      <div className="container">
        <nav className="header__nav">
          <div className="header__logo">
            <Typography as="span" variant="h5" weight="semibold">
              AppSprint
            </Typography>
          </div>
          <div className="header__menu">
            <a href="#features" className="header__link">
              <Typography variant="small" weight="medium">
                Características
              </Typography>
            </a>
            <a href="#contact" className="header__link">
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
