import { useEffect, useState } from 'react'
import Item from '../components/products/Item.jsx'

const sections = [
  {
    id: 'raquetas',
    title: 'Raquetas',
    description: 'Control, potencia y tecnología Wilson para cada estilo de juego.',
  },
  {
    id: 'pelotas',
    title: 'Pelotas',
    description: 'Pelotas de competencia aprobadas por la ITF para entrenar y jugar.',
  },
  {
    id: 'raqueteros',
    title: 'Raqueteros',
    description: 'Protección térmica, compartimentos inteligentes y transporte versátil.',
  },
]

function ItemListContainer() {
  const [products, setProducts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/productos.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('No se pudo cargar el catalogo')
        }

        return response.json()
      })
      .then((data) => setProducts(data))
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false))
  }, [])

  if (isLoading) {
    return <p className="status-message">Cargando productos...</p>
  }

  if (error) {
    return <p className="status-message error-message">{error}</p>
  }

  return (
    <section className="page-section catalog-page">
      <div className="section-heading">
        <span>Wilson Tenis</span>
        <h1>Catálogo por secciones</h1>
        <p>
          Explorá raquetas, pelotas y raqueteros. Descubrí la exclusiva colección
          RF en su sección dedicada.
        </p>
      </div>

      {sections.map((section) => {
        const sectionProducts = products.filter(
          (product) => product.section === section.id,
        )

        if (sectionProducts.length === 0) {
          return null
        }

        return (
          <section className="catalog-section" id={section.id} key={section.id}>
            <div className="catalog-section-heading">
              <h2>{section.title}</h2>
              <p>{section.description}</p>
            </div>
            <div className="product-grid">
              {sectionProducts.map((product) => (
                <Item key={product.id} product={product} />
              ))}
            </div>
          </section>
        )
      })}
    </section>
  )
}

export default ItemListContainer
