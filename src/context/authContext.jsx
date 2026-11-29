import { useState, useEffect, useCallback, useMemo } from 'react'
import { AuthContext } from './authContextInstance'
import {
  getTokenClaims,
  getTokenExpiration,
  isTokenExpired,
} from '../utils/token'

function readStoredToken() {
  const stored = localStorage.getItem('token')
  return stored && !isTokenExpired(stored) ? stored : null
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readStoredToken)

  // Si al abrir la app había un token guardado pero ya vencido, avisamos
  const [sessionExpired, setSessionExpired] = useState(() => {
    const stored = localStorage.getItem('token')
    return !!stored && isTokenExpired(stored)
  })

  const claims = useMemo(() => getTokenClaims(token), [token])
  const role = claims?.role ?? null
  const email = claims?.sub ?? null

  const logout = useCallback(() => {
    localStorage.removeItem('token')
    setToken(null)
  }, [])

  const expireSession = useCallback(() => {
    setSessionExpired(true)
    logout()
  }, [logout])

  function saveToken(newToken) {
    localStorage.setItem('token', newToken)
    setToken(newToken)
    setSessionExpired(false)
  }

  // Borra un token vencido que haya quedado guardado de una sesión anterior
  useEffect(() => {
    const stored = localStorage.getItem('token')
    if (stored && isTokenExpired(stored)) {
      localStorage.removeItem('token')
    }
  }, [])

  // Cierra la sesión justo cuando el token llega a su hora de expiración
  useEffect(() => {
    if (!token) return

    const expiration = getTokenExpiration(token)
    if (!expiration) return

    const timeLeft = expiration - Date.now()
    const timeoutId = setTimeout(expireSession, Math.max(timeLeft, 0))

    return () => clearTimeout(timeoutId)
  }, [token, expireSession])

  // Escucha el aviso que manda Axios cuando detecta un token vencido
  useEffect(() => {
    window.addEventListener('auth:expired', expireSession)
    return () => window.removeEventListener('auth:expired', expireSession)
  }, [expireSession])

  const value = {
    token,
    role,
    email,
    isAdmin: role === 'ADMIN',
    isAuthenticated: !!token,
    sessionExpired,
    saveToken,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}