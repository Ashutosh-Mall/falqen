import { FiLogOut } from 'react-icons/fi'
import { Outlet, useNavigate } from 'react-router-dom'
import { clearAuth, getAuth } from '../../utils/authStorage'

function RightDashboard() {
  const navigate = useNavigate()
  const user = getAuth()?.response

  function signOut() {
    clearAuth()
    localStorage.removeItem('falqen_profile')
    localStorage.removeItem('falqen_github_account')
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-w-0 flex-1">
      <header className="flex min-h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-slate-800">Workspace</p>
        <div className="flex items-center gap-3">
          <span className="max-w-40 truncate text-sm text-slate-600">{user?.username || user?.email}</span>
          <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:border-indigo-600/50 hover:text-indigo-700" onClick={signOut} type="button">
            <FiLogOut aria-hidden="true" />
            <span className="hidden sm:inline">Sign out</span>
          </button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl p-4 sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  )
}

export default RightDashboard
