import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Alert from 'react-bootstrap/Alert'
import Spinner from 'react-bootstrap/Spinner'
import { FaCartPlus } from 'react-icons/fa'
import ImageCarousel from '../components/products/ImageCarousel.jsx'
import { useCart } from '../context/useCart.js'
import { getProducts } from '../services/productsService.js'

function ItemDetailContainer() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const [product, setProduct] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [wasAdded, setWasAdded] = useState(false)

  useEffect(() => {
    getProducts()
      .then((data) => {
        const selectedProduct = data.find((item) => String(item.id) === String(id))

        if (!selectedProduct) {
          throw new Error('Producto no encontrado')
        }

        setProduct(selectedProduct)
      })
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false))
  }, [id])

  const handleQuantityChange = (event) => {
    const nextQuantity = Number(event.target.value)
    setQuantity(Math.min(Math.max(nextQuantity, 1), product.stock))
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
    setWasAdded(true)
  }

  if (isLoading) {
    return (
      <div className="status-message text-center py-5">
        <Spinner animation="border" role="status" variant="dark" />
        <p className="mt-3">Cargando detalle...</p>
      </div>
    )
  }

  if (error) {
    return (
      <section className="page-section centered-section">
        <Alert variant="danger">{error}</Alert>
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
      <Helmet>
        <title>{product.name} | Wilson Tenis Argentina</title>
        <meta name="description" content={product.description} />
      </Helmet>

      <div className="detail-top">
        <ImageCarousel images={productImages} alt={product.name} />

        <div className="detail-content">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p className="detail-price">${product.price.toLocaleString('es-AR')}</p>
          <p>Stock disponible: {product.stock}</p>

          <div className="quantity-control">
            <label htmlFor="quantity">Cantidad</label>
            <input
              id="quantity"
              max={product.stock}
              min="1"
              type="number"
              value={quantity}
              onChange={handleQuantityChange}
            />
          </div>

          <div className="detail-actions">
            <button className="button" type="button" onClick={handleAddToCart}>
              <FaCartPlus aria-hidden="true" /> Agregar al carrito
            </button>
            <Link className="button button-outline" to="/carrito">
              Ver carrito
            </Link>
          </div>

          {wasAdded && (
            <p className="success-message">
              Producto agregado. El contador del carrito ya fue actualizado.
            </p>
          )}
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
