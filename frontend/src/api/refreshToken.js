const AUTH_API_URL = (import.meta.env.VITE_AUTH_API_URL || '/api/auth').replace(/\/+$/, '')

export async function refreshAccessToken(refreshToken) {
  let response
  try {
    response = await fetch(`${AUTH_API_URL}/refresh-token`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
  } catch {
    throw new Error('Unable to reach the authentication service while refreshing your session.')
  }

  const result = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(result?.message || result?.error || `Session refresh failed (${response.status}).`)
  }
  return result
}
