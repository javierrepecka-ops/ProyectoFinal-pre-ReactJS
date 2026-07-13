import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Alert from 'react-bootstrap/Alert'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import Spinner from 'react-bootstrap/Spinner'
import Item from '../components/products/Item.jsx'
import { getProducts } from '../services/productsService.js'

function RF() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data.filter((product) => product.section === 'rf')))
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <div className="rf-page">
      <Helmet>
        <title>Colección RF by Roger Federer | Wilson Tenis Argentina</title>
        <meta
          name="description"
          content="Descubrí la colección RF de Roger Federer: raquetas y raqueteros premium con la calidad legendaria de Wilson."
        />
      </Helmet>

      <section className="rf-hero">
        <img src="/img/hero-roger.png" alt="Roger Federer con raquetas Wilson RF" />
        <div className="rf-hero-overlay" />
        <div className="rf-hero-content">
          <span>Colección exclusiva</span>
          <h1>RF by Roger Federer</h1>
          <p>
            Elegancia suiza, precisión absoluta y diseño premium. La línea
            creada por Roger Federer para quienes buscan lo mejor del tenis.
          </p>
        </div>
      </section>

      <section className="rf-intro">
        <h2>Hecho para la perfección</h2>
        <p>
          Cada pieza de la colección RF refleja décadas de experiencia en las
          canchas más importantes del mundo. Raquetas y raqueteros con acabados
          en negro mate, detalles en cuero y la calidad legendaria de Wilson.
        </p>
      </section>

      <section className="rf-products">
        <div className="rf-products-heading">
          <span>Edición limitada</span>
          <h2>Productos RF</h2>
        </div>

        {isLoading ? (
          <div className="status-message rf-status text-center py-5">
            <Spinner animation="border" role="status" variant="light" />
            <p className="mt-3">Cargando colección RF...</p>
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : (
          <Row className="g-4 rf-product-grid">
            {products.map((product) => (
              <Col className="d-flex" key={product.id} lg={4} sm={6} xs={12}>
                <Item product={product} />
              </Col>
            ))}
          </Row>
        )}

        <div className="rf-cta">
          <Link className="button button-rf" to="/productos">
            Ver todo el catálogo
          </Link>
        </div>
      </section>
    </div>
  )
}

export default RF
