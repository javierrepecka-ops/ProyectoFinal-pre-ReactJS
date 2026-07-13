import { useEffect, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Alert from 'react-bootstrap/Alert'
import Badge from 'react-bootstrap/Badge'
import Button from 'react-bootstrap/Button'
import Modal from 'react-bootstrap/Modal'
import Spinner from 'react-bootstrap/Spinner'
import Table from 'react-bootstrap/Table'
import { FaEdit, FaTimes } from 'react-icons/fa'
import {
  FaBoxesStacked,
  FaCircleCheck,
  FaLayerGroup,
  FaPlus,
  FaTrash,
} from 'react-icons/fa6'
import ProductForm from '../components/products/ProductForm.jsx'
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from '../services/productsService.js'
import { getInitialProductFormData } from '../utils/productFormUtils.js'

function getStockVariant(stock) {
  if (stock <= 3) {
    return 'danger'
  }

  if (stock <= 8) {
    return 'warning'
  }

  return 'success'
}

function AdminProducts() {
  const [products, setProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [productToDelete, setProductToDelete] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  const formInitialData = useMemo(
    () => getInitialProductFormData(editingProduct),
    [editingProduct],
  )

  const loadProducts = () => {
    getProducts()
      .then(setProducts)
      .catch((productsError) => setError(productsError.message))
      .finally(() => setIsLoading(false))
  }

  useEffect(() => {
    loadProducts()
  }, [])

  const handleSubmit = async (productPayload) => {
    setIsSubmitting(true)
    setError('')
    setSuccessMessage('')

    try {
      if (editingProduct) {
        const updatedProduct = await updateProduct(editingProduct.id, productPayload)
        setProducts((currentProducts) =>
          currentProducts.map((product) =>
            product.id === editingProduct.id ? updatedProduct : product,
          ),
        )
        setEditingProduct(null)
        setSuccessMessage('Producto editado correctamente.')
      } else {
        const createdProduct = await createProduct(productPayload)
        setProducts((currentProducts) => [...currentProducts, createdProduct])
        setSuccessMessage('Producto creado correctamente.')
      }
    } catch (submitError) {
      setError(submitError.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleConfirmDelete = async () => {
    if (!productToDelete) {
      return
    }

    setIsDeleting(true)
    setError('')
    setSuccessMessage('')

    try {
      await deleteProduct(productToDelete.id)
      setProducts((currentProducts) =>
        currentProducts.filter(
          (currentProduct) => currentProduct.id !== productToDelete.id,
        ),
      )
      setSuccessMessage('Producto eliminado correctamente.')
      setProductToDelete(null)
    } catch (deleteError) {
      setError(deleteError.message)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <section className="page-section admin-page">
      <Helmet>
        <title>Gestión de productos | Wilson Tenis Argentina</title>
        <meta
          name="description"
          content="Panel privado para administrar el catálogo: crear, editar y eliminar productos con Firebase."
        />
      </Helmet>

      <div className="section-heading">
        <span>Panel privado</span>
        <h1>Gestión de productos</h1>
        <p>
          Agregá nuevos productos desde el formulario y administrá el catálogo
          desde la tabla.
        </p>
      </div>

      <div className="admin-summary">
        <div className="admin-summary-card">
          <FaBoxesStacked aria-hidden="true" />
          <div>
            <strong>{products.length}</strong>
            <span>productos cargados</span>
          </div>
        </div>
        <div className="admin-summary-card">
          <FaLayerGroup aria-hidden="true" />
          <div>
            <strong>{new Set(products.map((product) => product.category)).size}</strong>
            <span>categorías</span>
          </div>
        </div>
        <div className="admin-summary-card">
          <FaCircleCheck aria-hidden="true" />
          <div>
            <strong>{products.filter((product) => product.stock > 0).length}</strong>
            <span>con stock</span>
          </div>
        </div>
      </div>

      <div className="admin-layout">
        <article className="admin-card">
          <div className="admin-card-heading">
            <span>{editingProduct ? 'Modo edición' : 'Nuevo producto'}</span>
            <h2>{editingProduct ? 'Editar producto' : 'Agregar producto'}</h2>
            <p>
              Completá los datos principales. Los campos marcados como
              obligatorios no pueden quedar vacíos.
            </p>
          </div>

          {editingProduct && (
            <Alert className="admin-edit-alert" variant="info">
              Estás editando <strong>{editingProduct.name}</strong>. Guardá los
              cambios o cancelá la edición para volver al alta de productos.
            </Alert>
          )}

          <ProductForm
            key={editingProduct?.id || 'new-product'}
            buttonLabel={editingProduct ? 'Guardar cambios' : 'Agregar producto'}
            initialData={formInitialData}
            isSubmitting={isSubmitting}
            onSubmit={handleSubmit}
          />
          {editingProduct && (
            <Button
              className="button button-outline mt-2"
              type="button"
              variant="outline-dark"
              onClick={() => setEditingProduct(null)}
            >
              <FaTimes aria-hidden="true" /> Cancelar edición
            </Button>
          )}
        </article>

        <article className="admin-card">
          <div className="admin-card-heading">
            <span>Catálogo actual</span>
            <h2>Productos existentes</h2>
          </div>

          {isLoading && (
            <div className="status-message text-center py-4">
              <Spinner animation="border" role="status" variant="dark" />
              <p className="mt-2">Cargando productos...</p>
            </div>
          )}
          {error && <Alert variant="danger">{error}</Alert>}
          {successMessage && <Alert variant="success">{successMessage}</Alert>}

          {!isLoading && products.length > 0 && (
            <div className="admin-table-helper">
              <FaPlus aria-hidden="true" />
              <span>
                Para modificar un producto, tocá <strong>Editar</strong>. Para
                borrarlo, usá <strong>Eliminar</strong> y confirmá la acción.
              </span>
            </div>
          )}

          {!isLoading && products.length === 0 && (
            <div className="admin-empty-state">
              <h3>Todavía no hay productos</h3>
              <p>Agregá el primero con el formulario para verlo listado acá.</p>
            </div>
          )}

          {products.length > 0 && (
            <Table className="admin-products-table align-middle" responsive hover>
              <thead>
                <tr>
                  <th>Imagen</th>
                  <th>Nombre</th>
                  <th>Categoría</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th className="text-end">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    className={
                      editingProduct?.id === product.id ? 'admin-row-editing' : ''
                    }
                    key={product.id}
                  >
                    <td>
                      <img
                        className="admin-product-thumbnail"
                        src={product.image}
                        alt={product.name}
                      />
                    </td>
                    <td>
                      <strong>{product.name}</strong>
                      <small>{product.description}</small>
                    </td>
                    <td>{product.category}</td>
                    <td>${product.price.toLocaleString('es-AR')}</td>
                    <td>
                      <Badge bg={getStockVariant(product.stock)}>
                        {product.stock} unidades
                      </Badge>
                    </td>
                    <td>
                      <div className="admin-row-actions justify-content-end">
                        <Button
                          size="sm"
                          type="button"
                          variant="primary"
                          onClick={() => setEditingProduct(product)}
                        >
                          <FaEdit aria-hidden="true" /> Editar
                        </Button>
                        <Button
                          size="sm"
                          type="button"
                          variant="danger"
                          onClick={() => setProductToDelete(product)}
                        >
                          <FaTrash aria-hidden="true" /> Eliminar
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </article>
      </div>

      <Modal
        centered
        show={Boolean(productToDelete)}
        onHide={() => setProductToDelete(null)}
      >
        <Modal.Header closeButton>
          <Modal.Title>Confirmar eliminación</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          ¿Seguro que querés eliminar{' '}
          <strong>{productToDelete?.name}</strong>? Esta acción no se puede
          deshacer.
        </Modal.Body>
        <Modal.Footer>
          <Button
            disabled={isDeleting}
            variant="secondary"
            onClick={() => setProductToDelete(null)}
          >
            Cancelar
          </Button>
          <Button disabled={isDeleting} variant="danger" onClick={handleConfirmDelete}>
            {isDeleting ? 'Eliminando...' : 'Eliminar'}
          </Button>
        </Modal.Footer>
      </Modal>
    </section>
  )
}

export default AdminProducts
