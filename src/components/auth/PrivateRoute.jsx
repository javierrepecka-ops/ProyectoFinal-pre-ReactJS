import { Navigate, useLocation } from 'react-router-dom'
import Spinner from 'react-bootstrap/Spinner'
import { useAuth } from '../../context/useAuth.js'

function PrivateRoute({ children }) {
  const location = useLocation()
  const { isAuthenticated, isAuthLoading } = useAuth()

  if (isAuthLoading) {
    return (
      <div className="status-message text-center py-5">
        <Spinner animation="border" role="status" variant="dark" />
        <p className="mt-3">Verificando sesión...</p>
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: location }} to="/login" />
  }

  return children
}

export default PrivateRoute
