import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/layout/AppLayout'
import AboutPage from './pages/AboutPage'
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import NotFoundPage from './pages/NotFoundPage'
import { useAuthStore } from './store/authStore'

function App() {
  const user = useAuthStore((state) => state.user)
  const status = useAuthStore((state) => state.status)
  const login = useAuthStore((state) => state.login)
  const signup = useAuthStore((state) => state.signup)
  const logout = useAuthStore((state) => state.logout)
  const clearStatus = useAuthStore((state) => state.clearStatus)

  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/login"
          element={<AuthPage mode="login" user={user} status={status} onSubmit={login} onLogout={logout} onStatusClear={clearStatus} />}
        />
        <Route
          path="/register"
          element={<AuthPage mode="register" user={user} status={status} onSubmit={signup} onLogout={logout} onStatusClear={clearStatus} />}
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
