import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, UserRound } from 'lucide-react'
import SearchBar from './SearchBar.jsx'
import CartButton from '../cart/CartButton.jsx'
import AccountMenu from '../account/AccountMenu.jsx'
import CategoryMenu from './CategoryMenu.jsx'
import { appRoutes } from '../../constants/routes.js'

const navItems = [
  { to: appRoutes.home, label: 'Accueil' },
  { to: appRoutes.about, label: 'A propos' },
  { to: appRoutes.contact, label: 'Contact' },
]

export default function Navbar({ activeCategory, onSelectCategory }) {
  const cartCount = 3
  const [isAccountOpen, setIsAccountOpen] = useState(false)
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const accountMenuRef = useRef(null)
  const categoryMenuRef = useRef(null)
  const accountHoverTimeoutRef = useRef(null)
  const categoryHoverTimeoutRef = useRef(null)

  function clearAccountHoverTimeout() {
    if (accountHoverTimeoutRef.current) {
      clearTimeout(accountHoverTimeoutRef.current)
      accountHoverTimeoutRef.current = null
    }
  }

  function clearCategoryHoverTimeout() {
    if (categoryHoverTimeoutRef.current) {
      clearTimeout(categoryHoverTimeoutRef.current)
      categoryHoverTimeoutRef.current = null
    }
  }

  function openAccountMenu() {
    clearAccountHoverTimeout()
    setIsAccountOpen(true)
  }

  function closeAccountMenuWithDelay() {
    clearAccountHoverTimeout()
    accountHoverTimeoutRef.current = setTimeout(() => {
      setIsAccountOpen(false)
      accountHoverTimeoutRef.current = null
    }, 180)
  }

  function openCategoryMenu() {
    clearCategoryHoverTimeout()
    setIsCategoryOpen(true)
  }

  function closeCategoryMenuWithDelay() {
    clearCategoryHoverTimeout()
    categoryHoverTimeoutRef.current = setTimeout(() => {
      setIsCategoryOpen(false)
      categoryHoverTimeoutRef.current = null
    }, 180)
  }

  useEffect(() => {
    function handleDocumentClick(event) {
      if (!accountMenuRef.current?.contains(event.target)) {
        clearAccountHoverTimeout()
        setIsAccountOpen(false)
      }

      if (!categoryMenuRef.current?.contains(event.target)) {
        clearCategoryHoverTimeout()
        setIsCategoryOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        clearAccountHoverTimeout()
        clearCategoryHoverTimeout()
        setIsAccountOpen(false)
        setIsCategoryOpen(false)
      }
    }

    document.addEventListener('mousedown', handleDocumentClick)
    document.addEventListener('keydown', handleEscape)

    return () => {
      clearAccountHoverTimeout()
      clearCategoryHoverTimeout()
      document.removeEventListener('mousedown', handleDocumentClick)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <header className="navbar">
      <div className="navbar-top">
        <div className="logo-block">
          <div className="logo">
            <span>e-commerce.mg</span>
          </div>
        </div>

        <div
          className="category-menu-wrapper"
          ref={categoryMenuRef}
          onMouseEnter={openCategoryMenu}
          onMouseLeave={closeCategoryMenuWithDelay}
        >
          <button
            className={isCategoryOpen ? 'header-icon-button active' : 'header-icon-button'}
            type="button"
            aria-label="Menu catégories"
            aria-expanded={isCategoryOpen}
            onClick={() => {
              clearCategoryHoverTimeout()
              setIsCategoryOpen((current) => !current)
            }}
          >
            <Menu className="header-lucide-icon" aria-hidden="true" strokeWidth={1.9} />
          </button>

          {isCategoryOpen ? (
            <div className="category-dropdown-panel">
              <CategoryMenu
                activeCategory={activeCategory}
                onSelectCategory={(value) => {
                  onSelectCategory(value)
                  setIsCategoryOpen(false)
                }}
                className="category-menu-dropdown"
              />
            </div>
          ) : null}
        </div>

        <SearchBar />

        <div className="header-actions">
          <CartButton count={cartCount} />

          <div
            className="account-menu-wrapper"
            ref={accountMenuRef}
            onMouseEnter={openAccountMenu}
            onMouseLeave={closeAccountMenuWithDelay}
          >
            <button
              className={isAccountOpen ? 'account-trigger active' : 'account-trigger'}
              type="button"
              aria-label="Compte utilisateur"
              aria-expanded={isAccountOpen}
              onClick={() => {
                clearAccountHoverTimeout()
                setIsAccountOpen((current) => !current)
              }}
            >
              <UserRound className="account-trigger-icon" aria-hidden="true" strokeWidth={1.8} />
              <span className="account-trigger-content">
                <span className="account-trigger-welcome">Bienvenue</span>
                <span className="account-trigger-action">Se connecter / S&apos;inscrire</span>
              </span>
            </button>

            {isAccountOpen ? <AccountMenu onClose={() => setIsAccountOpen(false)} /> : null}
          </div>
        </div>
      </div>

      <div className="menus">
        <nav className="links" aria-label="Navigation principale">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
