const AUTH_KEY = 'falqen_auth'

export function getAuth() {
  try {
    return JSON.parse(localStorage.getItem(AUTH_KEY) || 'null')
  } catch {
    localStorage.removeItem(AUTH_KEY)
    return null
  }
}

export function storeAuth(auth) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(auth))
  window.dispatchEvent(new Event('falqen-auth-updated'))
}

export function clearAuth() {
  localStorage.removeItem(AUTH_KEY)
  window.dispatchEvent(new Event('falqen-auth-updated'))
}
