import { Navigate } from 'react-router-dom'
import LeftDashboard from './LeftDashboard'
import RightDashboard from './RightDashboard'
import { getAuth } from '../../utils/authStorage'

function DashboardLayout() {
  if (!getAuth()?.accessToken) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-slate-50 lg:pl-60 lg:flex">
      <LeftDashboard />
      <RightDashboard />
    </div>
  )
}

export default DashboardLayout
