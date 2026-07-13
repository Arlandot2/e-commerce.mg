import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/navigation/Navbar.jsx'
import { CATEGORY_MENU_ITEMS } from '../components/navigation/CategoryMenu.jsx'

export default function MainLayout() {
  const [activeCategory, setActiveCategory] = useState('all')
  const activeMenuItem =
    CATEGORY_MENU_ITEMS.find((item) => item.key === activeCategory) || CATEGORY_MENU_ITEMS[0]

  return (
    <div className="app-shell">
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />
      <main className="page-content">
        <Outlet context={{ activeCategory, activeMenuItem }} />
      </main>
    </div>
  )
}
