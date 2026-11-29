import api from './axios'

export async function getCategories() {
  const response = await api.get('/category')
  return response.data
}

export async function createCategory(category) {
  const response = await api.post('/category', category)
  return response.data
}

export async function updateCategory(id, category) {
  const response = await api.put(`/category/${id}`, category)
  return response.data
}

export async function deleteCategory(id) {
  await api.delete(`/category/${id}`)
}