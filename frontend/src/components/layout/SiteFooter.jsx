import { Link } from 'react-router-dom'
import FalconLogo from '../FalconLogo'

function SiteFooter() {
  return (
    <footer className="border-t border-line bg-soft px-5 pt-12 max-sm:px-4">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] gap-10 pb-10 max-sm:grid-cols-1">
        <div>
          <Link to="/" aria-label="Falqen home">
            <FalconLogo />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
            Understand your codebase. Make more of what you build.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-ink-soft">
          <Link className="hover:text-accent" to="/">Home</Link>
          <Link className="hover:text-accent" to="/about">About</Link>
          <Link className="hover:text-accent" to="/login">Sign in</Link>
          <Link className="hover:text-accent" to="/register">Create account</Link>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl justify-between gap-4 border-t border-line py-5 text-xs text-muted max-sm:flex-col">
        <span>© {new Date().getFullYear()} Falqen</span>
        <a className="hover:text-ink" href="#top">Back to top</a>
      </div>
    </footer>
  )
}

export default SiteFooter
