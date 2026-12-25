import { FiArrowUpRight, FiGitBranch } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { getAuth } from '../utils/authStorage'
import ProfileDashboardPage from './ProfileDashboardPage'

function DashboardPage() {
  const username = getAuth()?.response?.username || 'developer'

  return (
    <div>
      <p className="text-sm font-medium text-indigo-700">Dashboard</p>

      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
        Welcome, {username}
      </h1>

      <p className="mt-2 text-slate-600">
        Manage your account and explore your GitHub repositories.
      </p>

      <ProfileDashboardPage />

      <Link
        to="/dashboard/repositories"
        className="group mt-6 block rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-600/50"
      >
        <FiGitBranch className="text-indigo-700" />

        <h2 className="mt-4 font-semibold text-slate-900">
          GitHub repositories
        </h2>

        <p className="mt-1 text-sm text-slate-600">
          Link a GitHub username and view its repositories.
        </p>

        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-700">
          View repositories <FiArrowUpRight />
        </span>
      </Link>
    </div>
  )
}

export default DashboardPage