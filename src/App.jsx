
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { appRoutes } from './constants/routes.js'
import MainLayout from './layouts/MainLayout.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CartPage from './pages/CartPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={appRoutes.home} element={<HomePage />} />
          <Route path={appRoutes.about} element={<AboutPage />} />
          <Route path={appRoutes.wishlist} element={<WishlistPage />} />
          <Route path={appRoutes.cart} element={<CartPage />} />
          <Route path={appRoutes.contact} element={<ContactPage />} />
          <Route path={appRoutes.login} element={<LoginPage />} />
          <Route path={appRoutes.register} element={<RegisterPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
