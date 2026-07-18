import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import Button from 'react-bootstrap/Button'
import { FaTrashAlt, FaRegTrashAlt } from 'react-icons/fa'
import { useCart } from '../context/useCart.js'

function formatCurrency(value) {
  const numberValue = Number(value)
  const safeValue = Number.isFinite(numberValue) ? numberValue : 0

  return safeValue.toLocaleString('es-AR')
}

function Cart() {
  const { cart, clearCart, removeFromCart, totalItems, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <section className="page-section centered-section">
        <Helmet>
          <title>Tu carrito | Wilson Tenis Argentina</title>
        </Helmet>
        <h1>Tu carrito está vacío</h1>
        <p>Agregá productos desde el catálogo para verlos acá.</p>
        <Link className="button" to="/productos">
          Ir a productos
        </Link>
      </section>
    )
  }

  return (
    <section className="page-section">
      <Helmet>
        <title>{`Tu carrito (${totalItems}) | Wilson Tenis Argentina`}</title>
      </Helmet>

      <div className="section-heading">
        <span>Wilson Tenis</span>
        <h1>Tu carrito</h1>
        <p>Revisá los productos seleccionados antes de finalizar tu compra.</p>
      </div>

      <div className="cart-list">
        {cart.map((item) => {
          const price = Number(item.price) || 0
          const quantity = Number(item.quantity) || 0

          return (
            <article className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div>
                <h2>{item.name}</h2>
                <p>Cantidad: {quantity}</p>
                <p>Precio unitario: ${formatCurrency(price)}</p>
              </div>
              <strong>${formatCurrency(price * quantity)}</strong>
              <button
                className="icon-button"
                type="button"
                onClick={() => removeFromCart(item.id)}
              >
                <FaRegTrashAlt aria-hidden="true" /> Quitar
              </button>
            </article>
          )
        })}
      </div>

      <aside className="cart-summary">
        <p>Total de unidades: {totalItems}</p>
        <strong>Total: ${formatCurrency(totalPrice)}</strong>
        <Button type="button" variant="dark" onClick={clearCart}>
          <FaTrashAlt aria-hidden="true" /> Vaciar carrito
        </Button>
      </aside>
    </section>
  )
}

export default Cart
