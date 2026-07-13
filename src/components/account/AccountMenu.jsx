import {
  CreditCard,
  Heart,
  MessageSquareText,
  ReceiptText,
  ScrollText,
  TicketPercent,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import Button from '../common/Button.jsx'
import { appRoutes } from '../../constants/routes.js'

const menuItems = [
  { label: 'Mes Commandes', to: appRoutes.cart, icon: ReceiptText },
  { label: 'Mes pièces', to: appRoutes.about, icon: ScrollText },
  { label: 'Centre de Messagerie', to: appRoutes.contact, icon: MessageSquareText },
  { label: 'Paiement', to: appRoutes.cart, icon: CreditCard },
  { label: 'Mes favoris', to: appRoutes.wishlist, icon: Heart },
  { label: 'Mes coupons', to: appRoutes.home, icon: TicketPercent },
]

export default function AccountMenu({ onClose }) {
  return (
    <div className="account-menu-panel" role="menu" aria-label="Menu utilisateur">
      <div className="account-menu-auth">
        <Button
          as={NavLink}
          to={appRoutes.login}
          variant="dark"
          size="lg"
          className="account-menu-login"
          onClick={onClose}
        >
          Se connecter
        </Button>
        <Button
          as={NavLink}
          to={appRoutes.register}
          variant="ghost"
          size="md"
          className="account-menu-register"
          onClick={onClose}
        >
          S'inscrire
        </Button>
      </div>

      <div className="account-menu-items">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.label}
              to={item.to}
              className="account-menu-item"
              onClick={onClose}
            >
              <Icon className="account-menu-lucide-icon" aria-hidden="true" strokeWidth={1.8} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </div>
    </div>
  )
}
