import { FiGitBranch, FiHome } from 'react-icons/fi'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/dashboard', label: 'Overview', icon: FiHome, end: true },
  { to: '/dashboard/repositories', label: 'Repositories', icon: FiGitBranch },
]

function LeftDashboard() {
  return (
    <aside className="border-b border-slate-200 bg-white lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-60 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <Link className="block px-5 py-5 text-xl font-bold tracking-tight text-slate-900" to="/">falqen</Link>
      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 lg:flex-col" aria-label="Dashboard">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            className={({ isActive }) => `inline-flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}`}
            end={end}
            key={to}
            to={to}
          >
            <Icon aria-hidden="true" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default LeftDashboard
