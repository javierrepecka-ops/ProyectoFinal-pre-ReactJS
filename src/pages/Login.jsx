import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { FaSignInAlt } from 'react-icons/fa'
import { useAuth } from '../context/useAuth.js'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const from = location.state?.from?.pathname || '/carrito'

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await login(formData)
      navigate(from, { replace: true })
    } catch (loginError) {
      setError(loginError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page-section auth-page">
      <Helmet>
        <title>Iniciar sesión | Wilson Tenis Argentina</title>
        <meta
          name="description"
          content="Ingresá a tu cuenta de Wilson Tenis Argentina para acceder al carrito y al panel de gestión."
        />
      </Helmet>

      <div className="auth-card">
        <span className="product-category">Usuarios</span>
        <h1>Iniciar sesión</h1>
        <p>Accedé a tu cuenta para continuar con tu compra.</p>

        <Form className="auth-form" onSubmit={handleSubmit}>
          <Form.Group controlId="login-email">
            <Form.Label>Email</Form.Label>
            <Form.Control
              required
              autoComplete="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group controlId="login-password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              required
              autoComplete="current-password"
              minLength={6}
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
            />
          </Form.Group>

          {error && (
            <Alert className="mb-0" variant="danger">
              {error}
            </Alert>
          )}

          <Button
            className="button"
            disabled={isSubmitting}
            type="submit"
            variant="dark"
          >
            <FaSignInAlt aria-hidden="true" />{' '}
            {isSubmitting ? 'Ingresando...' : 'Ingresar'}
          </Button>
        </Form>

        <p className="auth-switch">
          ¿No tenés cuenta? <Link to="/registro">Registrate</Link>
        </p>
      </div>
    </section>
  )
}

export default Login
