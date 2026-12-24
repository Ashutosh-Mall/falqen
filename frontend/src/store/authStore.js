import { create } from 'zustand'
import { authApi } from '../services/api/authApi'

function readStoredUser() {
  const savedUser = localStorage.getItem('falqen_user')

  if (!savedUser) {
    return null
  }

  try {
    return JSON.parse(savedUser)
  } catch {
    localStorage.removeItem('falqen_user')
    return null
  }
}

function storeAuthData(data, set) {
  const user = data.response
  localStorage.setItem('falqen_access_token', data.accessToken)
  localStorage.setItem('falqen_refresh_token', data.refreshToken)
  localStorage.setItem('falqen_user', JSON.stringify(user))
  set({
    user,
    isAuthenticated: true,
    status: { type: 'success', message: 'You’re signed in.' },
  })
}

async function submitAuthRequest(request, values, set) {
  set({ status: { type: 'loading', message: 'Please wait…' } })

  try {
    const data = await request(values)
    storeAuthData(data, set)
    return true
  } catch (error) {
    set({
      status: {
        type: 'error',
        message: error instanceof Error ? error.message : 'Something went wrong. Please try again.',
      },
    })
    return false
  }
}

const initialToken = localStorage.getItem('falqen_access_token')
const initialUser = readStoredUser()

export const useAuthStore = create((set) => ({
  user: initialUser,
  isAuthenticated: Boolean(initialToken && initialUser),
  status: null,

  login: (credentials) => submitAuthRequest(authApi.login, credentials, set),
  signup: (credentials) => submitAuthRequest(authApi.signup, credentials, set),

  logout: () => {
    localStorage.removeItem('falqen_access_token')
    localStorage.removeItem('falqen_refresh_token')
    localStorage.removeItem('falqen_user')
    set({ user: null, isAuthenticated: false, status: null })
  },

  updateAuthState: (authData) => {
    if (!authData?.response || !authData?.accessToken || !authData?.refreshToken) {
      localStorage.removeItem('falqen_access_token')
      localStorage.removeItem('falqen_refresh_token')
      localStorage.removeItem('falqen_user')
      set({ user: null, isAuthenticated: false, status: null })
      return
    }

    storeAuthData(authData, set)
  },

  clearStatus: () => set({ status: null }),
}))
