import { appConfig } from '../config/appConfig.js'
import { mockProducts } from '../data/mocks/products.js'
import { fetchProducts } from '../services/api/productsApi.js'
import { mapProductsToCards } from '../services/mappers/productMapper.js'

export async function getProducts() {
  if (appConfig.useMockData) {
    return mapProductsToCards(mockProducts)
  }

  const apiProducts = await fetchProducts()
  return mapProductsToCards(apiProducts)
}
