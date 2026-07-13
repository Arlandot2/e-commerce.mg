import { useOutletContext } from 'react-router-dom'
import SectionHeading from '../components/common/SectionHeading.jsx'
import { CATEGORY_MENU_ITEMS } from '../components/navigation/CategoryMenu.jsx'
import ProductGrid from '../components/product/ProductGrid.jsx'
import { useProducts } from '../hooks/useProducts.js'

export default function HomePage() {
  const { products, isLoading, error } = useProducts()
  const { activeCategory, activeMenuItem } = useOutletContext()

  const resolvedActiveMenuItem =
    CATEGORY_MENU_ITEMS.find((item) => item.key === activeCategory) || activeMenuItem
  const activeMatches = resolvedActiveMenuItem?.matches || []
  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((product) => activeMatches.includes(product.category))

  return (
    <section className="page-section">
      <p className="eyebrow">Accueil</p>
      <h1>Base front-end pour un projet e-commerce moderne</h1>
      <p className="page-lead">
        Cette page sert maintenant de point d'entree pour une vraie architecture
        composants, hooks et donnees mockees remplacables plus tard par une API.
      </p>

      <SectionHeading
        eyebrow="Produits"
        title="Premiere grille branchee sur le repository"
        description={`Les cartes affichent des donnees venant du flux mocks -> repository -> hook -> composants. Menu actif : ${resolvedActiveMenuItem?.label || 'Automobile'}.`}
      />

      {isLoading ? <p>Chargement des produits...</p> : null}
      {error ? <p>{error}</p> : null}
      {!isLoading && !error && filteredProducts.length > 0 ? (
        <ProductGrid products={filteredProducts} />
      ) : null}
      {!isLoading && !error && filteredProducts.length === 0 ? (
        <p>Aucun produit trouve pour cette categorie.</p>
      ) : null}
    </section>
  )
}
