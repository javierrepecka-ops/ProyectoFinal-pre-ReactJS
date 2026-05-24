import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section className="page-section centered-section">
      <h1>Pagina no encontrada</h1>
      <p>La ruta que buscaste no existe.</p>
      <Link className="button" to="/">
        Volver al inicio
      </Link>
    </section>
  )
}

export default NotFound
