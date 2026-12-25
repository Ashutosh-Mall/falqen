import { FiArrowUpRight, FiGitBranch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import ProfileDashboardPage from './ProfileDashboardPage'
import { getAuth } from '../utils/authStorage'

function DashboardPage() {
  const user = getAuth()?.response

  return (
    <div>
      <p className="text-sm font-medium text-indigo-700">Dashboard</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
        Welcome, {user?.username || 'developer'}
      </h1>
      <p className="mt-2 text-slate-600">Manage your account and explore your GitHub repositories.</p>

      <ProfileDashboardPage />

      <div className="mt-6">
        <Link className="group block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-600/50" to="/dashboard/repositories">
          <FiGitBranch className="text-indigo-700" />
          <h2 className="mt-4 font-semibold text-slate-900">GitHub repositories</h2>
          <p className="mt-1 text-sm text-slate-600">Link a GitHub username and view its repositories.</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-700">View repositories <FiArrowUpRight /></span>
        </Link>
      </div>
    </div>
  )
}

export default DashboardPage
