import { FaShoppingCart } from 'react-icons/fa'
import { useCart } from '../../context/useCart.js'
import { CartBadge, CartLink } from '../../styles/styled.js'

function CartWidget() {
  const { totalItems } = useCart()

  return (
    <CartLink className="cart-widget" to="/carrito" aria-label="Ir al carrito">
      <FaShoppingCart aria-hidden="true" />
      <CartBadge className="cart-count">{totalItems}</CartBadge>
    </CartLink>
  )
}

export default CartWidget
