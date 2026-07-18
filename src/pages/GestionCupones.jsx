import { useEffect, useMemo, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import Alert from 'react-bootstrap/Alert'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import Spinner from 'react-bootstrap/Spinner'
import Table from 'react-bootstrap/Table'
import { FaPercent, FaPlus, FaTrashAlt } from 'react-icons/fa'
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import { db, isFirebaseConfigured } from '../firebase/config.js'

const COUPONS_COLLECTION = 'cupones'

function formatDiscount(discount) {
  const numberValue = Number(discount)
  const safeValue = Number.isFinite(numberValue) ? numberValue : 0

  return safeValue.toLocaleString('es-AR')
}

function GestionCupones() {
  const [coupons, setCoupons] = useState([])
  const [formData, setFormData] = useState({ code: '', discount: '' })
  const [isLoading, setIsLoading] = useState(isFirebaseConfigured && Boolean(db))
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [deletingCouponId, setDeletingCouponId] = useState('')
  const [error, setError] = useState(
    isFirebaseConfigured && db ? '' : 'Configurá Firebase para gestionar cupones.',
  )
  const [successMessage, setSuccessMessage] = useState('')

  const sortedCoupons = useMemo(
    () =>
      [...coupons].sort((firstCoupon, secondCoupon) =>
        (firstCoupon.code || '').localeCompare(secondCoupon.code || ''),
      ),
    [coupons],
  )

  useEffect(() => {
    if (!isFirebaseConfigured || !db) {
      return undefined
    }

    const couponsCollection = collection(db, COUPONS_COLLECTION)
    const unsubscribe = onSnapshot(
      couponsCollection,
      (snapshot) => {
        setCoupons(
          snapshot.docs.map((couponDoc) => ({
            id: couponDoc.id,
            ...couponDoc.data(),
          })),
        )
        setIsLoading(false)
      },
      (snapshotError) => {
        setError(`No se pudieron cargar los cupones: ${snapshotError.message}`)
        setIsLoading(false)
      },
    )

    return unsubscribe
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((currentData) => ({ ...currentData, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setSuccessMessage('')

    if (!isFirebaseConfigured || !db) {
      setError('Configurá Firebase para gestionar cupones.')
      return
    }

    const code = formData.code.trim().toUpperCase()
    const discount = Number(formData.discount)

    if (!code || !Number.isFinite(discount) || discount <= 0 || discount > 100) {
      setError('Ingresá un código y un porcentaje entre 1 y 100.')
      return
    }

    setIsSubmitting(true)

    try {
      await addDoc(collection(db, COUPONS_COLLECTION), {
        code,
        discount,
        createdAt: serverTimestamp(),
      })
      setFormData({ code: '', discount: '' })
      setSuccessMessage('Cupón creado correctamente.')
    } catch (submitError) {
      setError(`No se pudo crear el cupón: ${submitError.message}`)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (couponId) => {
    setError('')
    setSuccessMessage('')
    setDeletingCouponId(couponId)

    if (!isFirebaseConfigured || !db) {
      setError('Configurá Firebase para gestionar cupones.')
      setDeletingCouponId('')
      return
    }

    try {
      await deleteDoc(doc(db, COUPONS_COLLECTION, couponId))
      setSuccessMessage('Cupón eliminado correctamente.')
    } catch (deleteError) {
      setError(`No se pudo eliminar el cupón: ${deleteError.message}`)
    } finally {
      setDeletingCouponId('')
    }
  }

  return (
    <section className="page-section admin-page">
      <Helmet>
        <title>Gestión de cupones | Wilson Tenis Argentina</title>
        <meta
          name="description"
          content="Panel privado para crear y eliminar cupones de descuento con Firebase."
        />
      </Helmet>

      <div className="section-heading">
        <span>Panel privado</span>
        <h1>Gestión de cupones</h1>
        <p>
          Creá códigos de descuento y eliminá los que ya no estén vigentes. La
          lista se sincroniza en tiempo real con Firestore.
        </p>
      </div>

      <div className="admin-summary coupon-summary">
        <div className="admin-summary-card">
          <FaPercent aria-hidden="true" />
          <div>
            <strong>{coupons.length}</strong>
            <span>cupones cargados</span>
          </div>
        </div>
      </div>

      <div className="admin-layout coupon-admin-layout">
        <article className="admin-card">
          <div className="admin-card-heading">
            <span>Nuevo cupón</span>
            <h2>Agregar descuento</h2>
            <p>El código se guarda en mayúsculas para evitar duplicados visuales.</p>
          </div>

          <Form className="product-form" onSubmit={handleSubmit}>
            <Form.Group controlId="coupon-code">
              <Form.Label>Código del cupón</Form.Label>
              <Form.Control
                required
                name="code"
                placeholder="Ej: WILSON20"
                type="text"
                value={formData.code}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group controlId="coupon-discount">
              <Form.Label>Porcentaje de descuento</Form.Label>
              <Form.Control
                required
                max="100"
                min="1"
                name="discount"
                placeholder="Ej: 20"
                type="number"
                value={formData.discount}
                onChange={handleChange}
              />
            </Form.Group>

            <Button
              className="button"
              disabled={isSubmitting || !isFirebaseConfigured}
              type="submit"
              variant="dark"
            >
              <FaPlus aria-hidden="true" />{' '}
              {isSubmitting ? 'Guardando...' : 'Crear cupón'}
            </Button>
          </Form>
        </article>

        <article className="admin-card">
          <div className="admin-card-heading">
            <span>Cupones actuales</span>
            <h2>Descuentos disponibles</h2>
          </div>

          {isLoading && (
            <div className="status-message text-center py-4">
              <Spinner animation="border" role="status" variant="dark" />
              <p className="mt-2">Cargando cupones...</p>
            </div>
          )}
          {error && <Alert variant="danger">{error}</Alert>}
          {successMessage && <Alert variant="success">{successMessage}</Alert>}

          {!isLoading && sortedCoupons.length === 0 && (
            <div className="admin-empty-state">
              <h3>Todavía no hay cupones</h3>
              <p>Creá el primero desde el formulario para verlo listado acá.</p>
            </div>
          )}

          {sortedCoupons.length > 0 && (
            <Table className="admin-products-table align-middle" responsive hover>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Descuento</th>
                  <th className="text-end">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {sortedCoupons.map((coupon) => (
                  <tr key={coupon.id}>
                    <td>
                      <strong>{coupon.code || 'Sin código'}</strong>
                    </td>
                    <td>{formatDiscount(coupon.discount)}%</td>
                    <td>
                      <div className="admin-row-actions justify-content-end">
                        <Button
                          disabled={deletingCouponId === coupon.id}
                          size="sm"
                          type="button"
                          variant="danger"
                          onClick={() => handleDelete(coupon.id)}
                        >
                          <FaTrashAlt aria-hidden="true" />{' '}
                          {deletingCouponId === coupon.id
                            ? 'Eliminando...'
                            : 'Eliminar'}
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
    </section>
  )
}

export default GestionCupones
