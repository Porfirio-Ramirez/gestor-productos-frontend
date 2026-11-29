import api from './axios'

export async function getProducts() {
  const response = await api.get('/products')
  return response.data
}

export async function getProductsByCategory(categoryId) {
  const response = await api.get(`/products/category/${categoryId}`)
  return response.data
}

export async function createProduct(product) {
  const response = await api.post('/products', product)
  return response.data
}

export async function updateProduct(id, product) {
  const response = await api.put(`/products/${id}`, product)
  return response.data
}

export async function deleteProduct(id) {
  await api.delete(`/products/${id}`)
}