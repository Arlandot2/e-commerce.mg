import {
  CarFront,
  Footprints,
  Gamepad2,
  HeartPulse,
  Refrigerator,
  Shirt,
  ShoppingBag,
  Sofa,
  Sparkles,
  Waves,
} from 'lucide-react'

export const CATEGORY_MENU_ITEMS = [
  { key: 'all', label: 'Automobile', icon: CarFront, matches: ['Mode', 'Tech', 'Maison', 'Accessoires'] },
  { key: 'tech', label: 'Appareils électroménagers', icon: Refrigerator, matches: ['Tech'] },
  { key: 'women', label: 'Vêtements pour femmes', icon: ShoppingBag, matches: ['Mode'] },
  { key: 'men', label: 'Vêtements pour hommes', icon: Shirt, matches: ['Mode'] },
  { key: 'furniture', label: 'Meubles', icon: Sofa, matches: ['Maison'] },
  { key: 'toys', label: 'Jouets et Jeux', icon: Gamepad2, matches: ['Tech'] },
  { key: 'shoes', label: 'Chaussures', icon: Footprints, matches: ['Mode'] },
  { key: 'beauty', label: 'Beauté et Santé', icon: HeartPulse, matches: ['Accessoires'] },
  { key: 'hair', label: 'Extensions de Cheveux et Perruques', icon: Waves, matches: ['Accessoires'] },
  { key: 'more', label: 'Maison et Décoration', icon: Sparkles, matches: ['Maison'] },
]

export default function CategoryMenu({
  activeCategory,
  onSelectCategory,
  className = '',
}) {
  return (
    <aside className={`category-menu ${className}`.trim()} aria-label="Catégories produits">
      <div className="category-menu-scroll">
        {CATEGORY_MENU_ITEMS.map((category) => {
          const Icon = category.icon
          const isActive = category.key === activeCategory

          return (
            <button
              key={category.key}
              className={isActive ? 'category-menu-item category-menu-item-active' : 'category-menu-item'}
              type="button"
              onClick={() => onSelectCategory(category.key)}
              aria-pressed={isActive}
            >
              <Icon className="category-menu-icon" aria-hidden="true" strokeWidth={1.7} />
              <span>{category.label}</span>
            </button>
          )
        })}
      </div>
    </aside>
  )
}
