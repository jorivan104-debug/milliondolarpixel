import './Footer.css'
import Typography from './Typography'

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__content">
          <div className="footer__brand">
            <Typography as="h3" variant="h5" weight="semibold">
              AppSprint
            </Typography>
            <Typography variant="small" className="footer__tagline">
              Convierte ideas en aplicaciones funcionales
            </Typography>
          </div>
          <div className="footer__links">
            <div className="footer__column">
              <Typography variant="small" weight="medium" className="footer__title">
                Producto
              </Typography>
              <a href="#features" className="footer__link">
                <Typography variant="small">Características</Typography>
              </a>
              <a href="#pricing" className="footer__link">
                <Typography variant="small">Precios</Typography>
              </a>
            </div>
            <div className="footer__column">
              <Typography variant="small" weight="medium" className="footer__title">
                Empresa
              </Typography>
              <a href="#about" className="footer__link">
                <Typography variant="small">Sobre nosotros</Typography>
              </a>
              <a href="#contact" className="footer__link">
                <Typography variant="small">Contacto</Typography>
              </a>
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <Typography variant="xs">
            © {new Date().getFullYear()} AppSprint. Todos los derechos reservados.
          </Typography>
        </div>
      </div>
    </footer>
  )
}

export default Footer
