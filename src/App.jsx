import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Products from './pages/Products'
import VerifyEmail from './pages/VerifyEmail'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import UsersAdmin from './pages/UsersAdmin'
import Categories from './pages/Categories'
import Brands from './pages/Brands'
import { useAuth } from '../context/useAuth'

function App() {
  const { isAuthenticated, isAdmin } = useAuth()
  const canAdmin = isAuthenticated && isAdmin

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/verify-email" element={<VerifyEmail />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route
        path="/products"
        element={isAuthenticated ? <Products /> : <Navigate to="/login" />}
      />
      <Route
        path="/admin/users"
        element={canAdmin ? <UsersAdmin /> : <Navigate to="/products" />}
      />
      <Route
        path="/admin/categories"
        element={canAdmin ? <Categories /> : <Navigate to="/products" />}
      />
      <Route
        path="/admin/brands"
        element={canAdmin ? <Brands /> : <Navigate to="/products" />}
      />
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  )
}

export default App