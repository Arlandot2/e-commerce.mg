import { NavLink } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'
import { appRoutes } from '../../constants/routes.js'

export default function CartButton({ count = 0 }) {
  const safeCount = Number.isFinite(count) ? Math.max(0, count) : 0
  const label = `Panier, ${safeCount} article${safeCount > 1 ? 's' : ''}`

  return (
    <NavLink
      to={appRoutes.cart}
      className={({ isActive }) => (isActive ? 'cart-button cart-button-active' : 'cart-button')}
      aria-label={label}
    >
      <span className="cart-button-visual" aria-hidden="true">
        <ShoppingCart className="cart-button-icon" strokeWidth={1.8} />
        <span className="cart-button-count">{safeCount}</span>
      </span>
      <span className="cart-button-label">Panier</span>
    </NavLink>
  )
}
