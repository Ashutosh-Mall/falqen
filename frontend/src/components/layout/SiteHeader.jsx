import { useState } from 'react'
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import FalconLogo from '../FalconLogo'
import { useAuthStore } from '../../store/authStore'

const navigation = [
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'Community', href: '/#community' },
  { label: 'FAQs', href: '/#faq' },
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="relative z-20 border-b border-line bg-page">
      <div className="mx-auto flex h-[76px] w-[min(1240px,calc(100%-40px))] items-center justify-between gap-6 max-sm:h-16 max-sm:w-[calc(100%-32px)]">
        <Link to="/" aria-label="Falqen home" onClick={closeMenu}>
          <FalconLogo />
        </Link>

        <nav
          className={`${menuOpen ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-line bg-page px-5 pb-5 pt-2 md:static md:flex md:flex-row md:items-center md:gap-8 md:border-0 md:bg-transparent md:p-0`}
          aria-label="Main navigation"
        >
          <Link className="py-3 text-sm font-medium text-ink-soft hover:text-accent md:py-0" to="/" onClick={closeMenu}>Home</Link>
          {navigation.map((item) => (
            <a className="py-3 text-sm font-medium text-ink-soft hover:text-accent md:py-0" href={item.href} key={item.label} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <Link className="py-3 text-sm font-medium text-ink-soft hover:text-accent md:py-0" to="/about" onClick={closeMenu}>About</Link>
          <Link className="flex items-center justify-between py-3 text-sm font-semibold text-accent md:hidden" to="/register" onClick={closeMenu}>
            Create an account <FiArrowUpRight />
          </Link>
        </nav>

        <div className="flex items-center gap-5 max-sm:gap-3">
          {user ? (
            <>
              <span className="max-w-32 truncate text-sm font-medium text-ink-soft max-sm:hidden">
                {user.username || user.email}
              </span>
              <button className="text-sm font-semibold text-ink-soft hover:text-accent" type="button" onClick={logout}>
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link className="text-sm font-semibold text-ink-soft hover:text-accent max-sm:hidden" to="/login">
                Sign in
              </Link>
              <Link className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-ink px-4 text-sm font-semibold text-page transition hover:-translate-y-0.5 max-sm:hidden" to="/register">
                Get started <FiArrowUpRight />
              </Link>
            </>
          )}
          <button
            className="grid size-10 place-items-center rounded-full border border-line text-ink md:hidden"
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default SiteHeader
