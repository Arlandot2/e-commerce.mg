export function mapProductToCard(product) {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    category: product.category,
    price: product.price,
    oldPrice: product.oldPrice,
    currency: product.currency,
    image: product.image,
    badge: product.badge,
    rating: product.rating,
    stock: product.stock,
    shortDescription: product.shortDescription,
  }
}

export function mapProductsToCards(products) {
  return products.map(mapProductToCard)
}
