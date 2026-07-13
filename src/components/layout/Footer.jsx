import { FaInstagram, FaFacebookF, FaXTwitter, FaYoutube } from 'react-icons/fa6'
import { SocialRow } from '../../styles/styled.js'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <img src="/img/logo.png" alt="Wilson" />
          <p>
            Wilson Tenis. Más de un siglo innovando en el deporte para que
            jugadores de todos los niveles compitan con confianza.
          </p>
          <SocialRow>
            <a href="#" aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="X">
              <FaXTwitter />
            </a>
            <a href="#" aria-label="YouTube">
              <FaYoutube />
            </a>
          </SocialRow>
        </div>

        <div className="footer-links">
          <h3>Productos</h3>
          <ul>
            <li>
              <a href="/productos#raquetas">Raquetas</a>
            </li>
            <li>
              <a href="/productos#pelotas">Pelotas</a>
            </li>
            <li>
              <a href="/productos#raqueteros">Raqueteros</a>
            </li>
            <li>
              <a href="/rf">Colección RF</a>
            </li>
          </ul>
        </div>

        <div className="footer-links">
          <h3>Ayuda</h3>
          <ul>
            <li>
              <a href="#">Envíos y devoluciones</a>
            </li>
            <li>
              <a href="#">Guía de encordado</a>
            </li>
            <li>
              <a href="#">Contacto</a>
            </li>
            <li>
              <a href="#">Tiendas oficiales</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Wilson Sporting Goods. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
