const AUTH_API_URL = (import.meta.env.VITE_AUTH_API_URL || '/api/auth').replace(/\/+$/, '')

async function post(path, payload) {
  let response

  try {
    response = await fetch(`${AUTH_API_URL}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Can’t reach the auth service. Check your connection and try again.')
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const message = data?.message || data?.error
    const fallback = response.status >= 500
      ? 'The auth service is unavailable right now. Please try again shortly.'
      : `We couldn’t complete that request (${response.status}). Check your details and try again.`

    throw new Error(message || fallback)
  }

  if (!data?.response || !data?.accessToken || !data?.refreshToken) {
    throw new Error('The auth service returned an unexpected response. Please try again.')
  }

  return data
}

export const authApi = {
  login: (credentials) => post('/login', credentials),
  signup: (details) => post('/register', details),
  refreshToken: (refreshToken) => post('/refresh-token', { refreshToken }),
}
