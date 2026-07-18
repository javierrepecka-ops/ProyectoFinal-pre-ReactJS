import { useMemo, useState } from 'react'
import { CartContext } from './cartContext.js'

function toNumber(value, fallback = 0) {
  const normalizedValue =
    typeof value === 'string'
      ? value
          .replace(/[^\d.,-]/g, '')
          .replace(/\.(?=\d{3}(?:\D|$))/g, '')
          .replace(',', '.')
      : value
  const numberValue = Number(normalizedValue)

  return Number.isFinite(numberValue) ? numberValue : fallback
}

function normalizeCartProduct(product, quantity) {
  const safeQuantity = Math.max(1, Math.floor(toNumber(quantity, 1)))
  const price = Math.max(0, toNumber(product.price ?? product.precio, 0))

  return {
    ...product,
    id: product.id,
    name: product.name || product.nombre || 'Producto sin nombre',
    image: product.image || product.imagen || '/img/logo.png',
    price,
    quantity: safeQuantity,
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState([])

  const addToCart = (product, quantity = 1) => {
    const cartProduct = normalizeCartProduct(product, quantity)

    setCart((currentCart) => {
      const productInCart = currentCart.find((item) => item.id === cartProduct.id)

      if (productInCart) {
        return currentCart.map((item) =>
          item.id === cartProduct.id
            ? { ...item, quantity: item.quantity + cartProduct.quantity }
            : item,
        )
      }

      return [...currentCart, cartProduct]
    })
  }

  const removeFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId))
  }

  const clearCart = () => {
    setCart([])
  }

  const totalItems = useMemo(
    () => cart.reduce((total, item) => total + toNumber(item.quantity, 0), 0),
    [cart],
  )

  const totalPrice = useMemo(
    () =>
      cart.reduce(
        (total, item) =>
          total + toNumber(item.price, 0) * toNumber(item.quantity, 0),
        0,
      ),
    [cart],
  )

  const value = {
    cart,
    addToCart,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrice,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
