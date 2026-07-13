import Button from 'react-bootstrap/Button'
import Col from 'react-bootstrap/Col'
import Form from 'react-bootstrap/Form'
import Row from 'react-bootstrap/Row'
import { FaSave } from 'react-icons/fa'
import {
  buildProductPayload,
  initialProductFormData,
} from '../../utils/productFormUtils.js'

function ProductForm({ buttonLabel, initialData, isSubmitting, onSubmit }) {
  const formData = initialData || initialProductFormData

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const nextFormData = Object.fromEntries(form.entries())
    onSubmit(buildProductPayload(nextFormData))
  }

  return (
    <Form className="product-form" onSubmit={handleSubmit}>
      <Row className="g-3">
        <Col md={6} xs={12}>
          <Form.Group controlId="product-name">
            <Form.Label>Nombre</Form.Label>
            <Form.Control
              required
              defaultValue={formData.name}
              name="name"
              type="text"
            />
          </Form.Group>
        </Col>

        <Col md={6} xs={12}>
          <Form.Group controlId="product-section">
            <Form.Label>Sección</Form.Label>
            <Form.Select required defaultValue={formData.section} name="section">
              <option value="raquetas">Raquetas</option>
              <option value="pelotas">Pelotas</option>
              <option value="raqueteros">Raqueteros</option>
              <option value="rf">RF</option>
            </Form.Select>
          </Form.Group>
        </Col>

        <Col md={6} xs={12}>
          <Form.Group controlId="product-category">
            <Form.Label>Categoría</Form.Label>
            <Form.Control
              required
              defaultValue={formData.category}
              name="category"
              type="text"
            />
          </Form.Group>
        </Col>

        <Col md={6} xs={12}>
          <Form.Group controlId="product-price">
            <Form.Label>Precio</Form.Label>
            <Form.Control
              required
              defaultValue={formData.price}
              min="1"
              name="price"
              type="number"
            />
          </Form.Group>
        </Col>

        <Col md={6} xs={12}>
          <Form.Group controlId="product-stock">
            <Form.Label>Stock</Form.Label>
            <Form.Control
              required
              defaultValue={formData.stock}
              min="0"
              name="stock"
              type="number"
            />
          </Form.Group>
        </Col>

        <Col md={6} xs={12}>
          <Form.Group controlId="product-image">
            <Form.Label>Imagen principal</Form.Label>
            <Form.Control
              required
              defaultValue={formData.image}
              name="image"
              type="text"
            />
          </Form.Group>
        </Col>

        <Col md={6} xs={12}>
          <Form.Group controlId="product-image-hover">
            <Form.Label>Imagen alternativa</Form.Label>
            <Form.Control
              defaultValue={formData.imageHover}
              name="imageHover"
              type="text"
            />
          </Form.Group>
        </Col>
      </Row>

      <Form.Group className="mt-3" controlId="product-description">
        <Form.Label>Descripción corta</Form.Label>
        <Form.Control
          as="textarea"
          required
          defaultValue={formData.description}
          name="description"
          rows={3}
        />
      </Form.Group>

      <Form.Group className="mt-3" controlId="product-biography">
        <Form.Label>Detalle del producto</Form.Label>
        <Form.Control
          as="textarea"
          required
          defaultValue={formData.biography}
          name="biography"
          rows={4}
        />
      </Form.Group>

      <Form.Group className="mt-3" controlId="product-specs">
        <Form.Label>Características</Form.Label>
        <Form.Control
          as="textarea"
          defaultValue={formData.specs}
          name="specs"
          placeholder={'Peso: 300 g\nBalance: 32 cm'}
          rows={4}
        />
      </Form.Group>

      <Button
        className="button mt-3"
        disabled={isSubmitting}
        type="submit"
        variant="dark"
      >
        <FaSave aria-hidden="true" /> {isSubmitting ? 'Guardando...' : buttonLabel}
      </Button>
    </Form>
  )
}

export default ProductForm
