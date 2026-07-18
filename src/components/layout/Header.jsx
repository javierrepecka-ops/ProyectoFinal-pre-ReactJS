import { Link, NavLink } from 'react-router-dom'
import { FaSignInAlt, FaSignOutAlt } from 'react-icons/fa'
import { useAuth } from '../../context/useAuth.js'
import CartWidget from '../cart/CartWidget.jsx'

function Header() {
  const { isAuthenticated, logout, user } = useAuth()

  return (
    <header className="site-header">
      <Link className="brand" to="/">
        <img src="/img/logo.png" alt="Wilson Tenis" />
      </Link>

      <nav className="main-nav" aria-label="Navegacion principal">
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/productos">Productos</NavLink>
        <NavLink to="/rf">RF</NavLink>
        <NavLink to="/admin">Gestión</NavLink>
        <NavLink to="/admin/cupones">Cupones</NavLink>
        <NavLink to="/carrito">Carrito</NavLink>
      </nav>

      <div className="header-actions">
        <CartWidget />
        {isAuthenticated ? (
          <button className="auth-button" type="button" onClick={logout}>
            <FaSignOutAlt aria-hidden="true" /> Salir{' '}
            {user?.displayName ? `(${user.displayName})` : ''}
          </button>
        ) : (
          <Link className="auth-button" to="/login">
            <FaSignInAlt aria-hidden="true" /> Ingresar
          </Link>
        )}
      </div>
    </header>
  )
}

export default Header
