import { useEffect, useState } from 'react'
import { refreshAccessToken } from '../api/refreshToken'
import { clearAuth, getAuth, storeAuth } from '../utils/authStorage'

function AuthRefresh() {
  const [error, setError] = useState('')

  useEffect(() => {
    let timer

    function scheduleRefresh() {
      window.clearTimeout(timer)
      const auth = getAuth()
      if (!auth?.refreshToken || !auth?.expiresAt) return

      const delay = Math.max(0, Number(auth.expiresAt) - Date.now() - 60_000)
      timer = window.setTimeout(async () => {
        try {
          const result = await refreshAccessToken(auth.refreshToken)
          if (!result?.accessToken || !result?.refreshToken || !Number(result?.expiresIn)) {
            throw new Error('The refresh service returned an invalid response.')
          }
          storeAuth({ ...auth, ...result, expiresAt: Date.now() + Number(result.expiresIn) })
          setError('')
        } catch (refreshError) {
          clearAuth()
          setError(refreshError instanceof Error ? refreshError.message : 'Your session could not be refreshed.')
        }
      }, delay)
    }

    scheduleRefresh()
    window.addEventListener('storage', scheduleRefresh)
    window.addEventListener('falqen-auth-updated', scheduleRefresh)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('storage', scheduleRefresh)
      window.removeEventListener('falqen-auth-updated', scheduleRefresh)
    }
  }, [])

  return error ? <p className="fixed bottom-4 right-4 z-50 rounded-lg bg-red-700 px-4 py-3 text-sm text-white shadow-lg" role="alert">{error}</p> : null
}

export default AuthRefresh
