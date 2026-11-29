import axios from 'axios'
import { isTokenExpired } from '../utils/token'

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (!token) return config

  if (isTokenExpired(token)) {
    localStorage.removeItem('token')
    window.dispatchEvent(new Event('auth:expired'))
    return config
  }

  config.headers.Authorization = `Bearer ${token}`
  return config
})

export default api