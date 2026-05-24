import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ImageCarousel from '../components/products/ImageCarousel.jsx'

function ItemDetailContainer() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/productos.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el producto')
        }

        return response.json()
      })
      .then((data) => {
        const selectedProduct = data.find((item) => item.id === Number(id))

        if (!selectedProduct) {
          throw new Error('Producto no encontrado')
        }

        setProduct(selectedProduct)
      })
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false))
  }, [id])

  if (isLoading) {
    return <p className="status-message">Cargando detalle...</p>
  }

  if (error) {
    return (
      <section className="page-section centered-section">
        <p className="status-message error-message">{error}</p>
        <Link className="button" to="/productos">
          Volver al catalogo
        </Link>
      </section>
    )
  }

  const productImages = [product.image, product.imageHover]

  return (
    <section
      className={`page-section detail-page ${product.section === 'rf' ? 'detail-page-rf' : ''}`}
    >
      <div className="detail-top">
        <ImageCarousel images={productImages} alt={product.name} />

        <div className="detail-content">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p className="detail-price">${product.price.toLocaleString('es-AR')}</p>
          <p>Stock disponible: {product.stock}</p>
        </div>
      </div>

      <section className="detail-bio">
        <h2>Detalle del producto</h2>
        <p>{product.biography}</p>
      </section>

      <section className="detail-specs">
        <h2>Características</h2>
        <ul>
          {Object.entries(product.specs).map(([label, value]) => (
            <li key={label}>
              <strong>{label}</strong>
              <span>{value}</span>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}

export default ItemDetailContainer
