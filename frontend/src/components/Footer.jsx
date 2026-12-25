import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-5 py-6 text-center text-sm text-slate-600 sm:flex-row sm:justify-between sm:px-8 sm:text-left lg:px-10">
        <span>© {new Date().getFullYear()} Falqen</span>
        <div className="flex gap-5">
          <Link className="hover:text-indigo-700" to="/">Home</Link>
          <Link className="hover:text-indigo-700" to="/about">About</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer
