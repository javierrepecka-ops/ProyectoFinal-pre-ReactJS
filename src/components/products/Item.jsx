import { Link } from 'react-router-dom'

function Item({ product }) {
  return (
    <article className="product-card">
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
      <div className="product-card-content">
        <span className="product-category">{product.category}</span>
        <h2>{product.name}</h2>
        <div className="product-card-footer">
          <strong>${product.price.toLocaleString('es-AR')}</strong>
          <Link className="button" to={`/producto/${product.id}`}>
            Ver detalle
          </Link>
        </div>
      </div>
    </article>
  )
}

export default Item
