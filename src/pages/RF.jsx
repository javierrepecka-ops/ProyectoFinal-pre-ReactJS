import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Item from '../components/products/Item.jsx'

function RF() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    fetch('/productos.json')
      .then((response) => response.json())
      .then((data) => setProducts(data.filter((product) => product.section === 'rf')))
      .finally(() => setIsLoading(false))
  }, [])

  return (
    <div className="rf-page">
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
          <p className="status-message rf-status">Cargando colección RF...</p>
        ) : (
          <div className="product-grid rf-product-grid">
            {products.map((product) => (
              <Item key={product.id} product={product} />
            ))}
          </div>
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
