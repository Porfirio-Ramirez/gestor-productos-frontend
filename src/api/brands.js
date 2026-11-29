import api from './axios'

export async function getBrands() {
  const response = await api.get('/brand')
  return response.data
}

export async function createBrand(brand) {
  const response = await api.post('/brand', brand)
  return response.data
}

export async function updateBrand(id, brand) {
  const response = await api.put(`/brand/${id}`, brand)
  return response.data
}

export async function deleteBrand(id) {
  await api.delete(`/brand/${id}`)
}