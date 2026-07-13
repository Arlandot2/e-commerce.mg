import { formatPrice } from '../../utils/formatPrice.js'
import Button from '../common/Button.jsx'

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card-media">
        <img src={product.image} alt={product.name} />
        <span className="product-badge">{product.badge}</span>
      </div>
      <div className="product-card-body">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-description">{product.shortDescription}</p>
        <div className="product-meta">
          <div className="product-prices">
            <strong>{formatPrice(product.price, product.currency)}</strong>
            {product.oldPrice ? (
              <span>{formatPrice(product.oldPrice, product.currency)}</span>
            ) : null}
          </div>
          <span className="product-rating">{product.rating}/5</span>
        </div>
        <Button className="mt-4 w-full" size="md">
          Commander
        </Button>
      </div>
    </article>
  )
}
