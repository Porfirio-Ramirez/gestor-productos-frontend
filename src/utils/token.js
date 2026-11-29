import { jwtDecode } from 'jwt-decode'

export function getTokenClaims(token) {
  if (!token) return null
  try {
    return jwtDecode(token)
  } catch {
    return null
  }
}

export function getTokenExpiration(token) {
  const claims = getTokenClaims(token)
  return claims?.exp ? claims.exp * 1000 : null
}

export function isTokenExpired(token) {
  const expiration = getTokenExpiration(token)
  if (!expiration) return true
  return Date.now() >= expiration
}