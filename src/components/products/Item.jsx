import Card from 'react-bootstrap/Card'
import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

function Item({ product }) {
  return (
    <Card className="product-card h-100 w-100">
      <div
        className={`product-card-images ${
          ['pelotas', 'raqueteros', 'raquetas'].includes(product.section)
            ? 'product-card-images-white'
            : ''
        }`}
      >
        <img
          className="product-image-primary"
          src={product.image}
          alt={product.name}
        />
        <img
          className="product-image-hover"
          src={product.imageHover}
          alt={`${product.name} vista alternativa`}
        />
      </div>
      <Card.Body className="product-card-content">
        <span className="product-category">{product.category}</span>
        <Card.Title as="h2">{product.name}</Card.Title>
        <div className="product-card-footer">
          <strong>${product.price.toLocaleString('es-AR')}</strong>
          <Link className="button" to={`/producto/${product.id}`}>
            Ver detalle <FaArrowRight aria-hidden="true" />
          </Link>
        </div>
      </Card.Body>
    </Card>
  )
}

export default Item
