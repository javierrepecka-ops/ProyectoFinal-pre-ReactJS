import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { FaUserPlus } from 'react-icons/fa'
import { useAuth } from '../context/useAuth.js'

function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await register(formData)
      navigate('/carrito', { replace: true })
    } catch (registerError) {
      setError(registerError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page-section auth-page">
      <Helmet>
        <title>Crear cuenta | Wilson Tenis Argentina</title>
        <meta
          name="description"
          content="Registrate en Wilson Tenis Argentina para gestionar tus compras y acceder a secciones privadas."
        />
      </Helmet>

      <div className="auth-card">
        <span className="product-category">Usuarios</span>
        <h1>Crear cuenta</h1>
        <p>Registrate para gestionar tus compras y acceder a secciones privadas.</p>

        <Form className="auth-form" onSubmit={handleSubmit}>
          <Form.Group controlId="register-name">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              required
              autoComplete="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group controlId="register-email">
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

          <Form.Group controlId="register-password">
            <Form.Label>Contraseña</Form.Label>
            <Form.Control
              required
              autoComplete="new-password"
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
            <FaUserPlus aria-hidden="true" />{' '}
            {isSubmitting ? 'Creando cuenta...' : 'Registrarme'}
          </Button>
        </Form>

        <p className="auth-switch">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </div>
    </section>
  )
}

export default Register
