import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

function NotFound() {
  return (
    <section className="page-section centered-section">
      <Helmet>
        <title>Página no encontrada | Wilson Tenis Argentina</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <h1>Pagina no encontrada</h1>
      <p>La ruta que buscaste no existe.</p>
      <Link className="button" to="/">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFound
