import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { Link } from 'react-router-dom'

function NavBar() {
  const [open, setOpen] = useState(false)
  const closeMenu = () => setOpen(false)

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="relative mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8 lg:px-10" aria-label="Main navigation">
        <Link className="text-xl font-bold tracking-tight text-slate-900" to="/" onClick={closeMenu}>falqen</Link>
        <button
          className="grid size-10 place-items-center rounded-lg border border-slate-200 text-slate-800 md:hidden"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <div
          id="site-menu"
          className={`${open ? 'flex' : 'hidden'} absolute left-0 right-0 top-full z-50 flex-col gap-1 border-b border-slate-200 bg-white px-5 pb-4 pt-2 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-6 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <Link className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-700" to="/" onClick={closeMenu}>Home</Link>
          <Link className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-700" to="/about" onClick={closeMenu}>About</Link>
          <Link className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:text-indigo-700" to="/login" onClick={closeMenu}>Log in</Link>
          <Link className="inline-flex min-h-10 items-center justify-center rounded-lg bg-indigo-700 px-4 text-sm font-semibold text-white transition hover:bg-indigo-800" to="/signup" onClick={closeMenu}>Sign up</Link>
        </div>
      </nav>
    </header>
  )
}

export default NavBar
