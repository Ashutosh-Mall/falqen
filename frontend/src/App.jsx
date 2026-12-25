import { Navigate, Outlet, Route, Routes } from 'react-router-dom'
import AuthRefresh from './components/AuthRefresh'
import DashboardLayout from './components/dashboard/DashboardLayout'
import Footer from './components/Footer'
import NavBar from './components/NavBar'
import AboutPage from './pages/AboutPage'
import DashboardPage from './pages/DashboardPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RepositoryDashboardPage from './pages/RepositoryDashboardPage'
import SignupPage from './pages/SignupPage'

function PublicLayout() {
  return (
    <>
      <NavBar />
      <Outlet />
      <Footer />
    </>
  )
}

function App() {
  return (
    <>
      <AuthRefresh />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="profile" element={<Navigate to="/dashboard" replace />} />
          <Route path="repositories" element={<RepositoryDashboardPage />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
