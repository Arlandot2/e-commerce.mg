import { appConfig } from '../../config/appConfig.js'

export async function fetchProducts() {
  const response = await fetch(`${appConfig.apiBaseUrl}/products`)

  if (!response.ok) {
    throw new Error('Impossible de recuperer les produits.')
  }

  return response.json()
}
