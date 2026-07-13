import { useEffect, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Alert from 'react-bootstrap/Alert'
import Col from 'react-bootstrap/Col'
import Row from 'react-bootstrap/Row'
import Spinner from 'react-bootstrap/Spinner'
import Item from '../components/products/Item.jsx'
import Pagination from '../components/products/Pagination.jsx'
import SearchBar from '../components/products/SearchBar.jsx'
import { getProducts } from '../services/productsService.js'

const PRODUCTS_PER_PAGE = 6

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
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((fetchError) => setError(fetchError.message))
      .finally(() => setIsLoading(false))
  }, [])

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.toLowerCase().trim()

    if (!normalizedQuery) {
      return products
    }

    return products.filter((product) => {
      const searchableContent = [
        product.name,
        product.category,
        product.description,
        product.section,
      ]
        .join(' ')
        .toLowerCase()

      return searchableContent.includes(normalizedQuery)
    })
  }, [products, searchQuery])

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE),
  )

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE
    return filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE)
  }, [currentPage, filteredProducts])

  const handleSearchChange = (query) => {
    setSearchQuery(query)
    setCurrentPage(1)
  }

  if (isLoading) {
    return (
      <div className="status-message text-center py-5">
        <Spinner animation="border" role="status" variant="dark" />
        <p className="mt-3">Cargando productos...</p>
      </div>
    )
  }

  if (error) {
    return (
      <section className="page-section">
        <Alert variant="danger">{error}</Alert>
      </section>
    )
  }

  return (
    <section className="page-section catalog-page">
      <Helmet>
        <title>Catálogo | Wilson Tenis Argentina</title>
        <meta
          name="description"
          content="Explorá el catálogo Wilson: raquetas, pelotas y raqueteros. Buscá en tiempo real y navegá por páginas."
        />
      </Helmet>

      <div className="section-heading">
        <span>Wilson Tenis</span>
        <h1>Catálogo por secciones</h1>
        <p>
          Explorá raquetas, pelotas y raqueteros. Descubrí la exclusiva colección
          RF en su sección dedicada.
        </p>
      </div>

      <SearchBar query={searchQuery} onQueryChange={handleSearchChange} />

      {filteredProducts.length === 0 && (
        <Alert variant="info">
          No encontramos productos para "{searchQuery}".
        </Alert>
      )}

      {sections.map((section) => {
        const sectionProducts = paginatedProducts.filter(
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
            <Row className="g-4">
              {sectionProducts.map((product) => (
                <Col className="d-flex" key={product.id} lg={4} sm={6} xs={12}>
                  <Item product={product} />
                </Col>
              ))}
            </Row>
          </section>
        )
      })}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </section>
  )
}

export default ItemListContainer
