import { Link, NavLink } from 'react-router-dom'

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <img src="/img/logo.png" alt="Wilson Tenis" />
      </Link>

      <nav className="main-nav" aria-label="Navegacion principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/rf">RF</NavLink>
      </nav>
    </header>
  )
}

export default Header
