import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="mx-auto grid min-h-[calc(100vh-180px)] w-[calc(100%-40px)] max-w-3xl content-center py-16 text-center">
      <p className="font-mono text-xs uppercase tracking-[.14em] text-accent">404 — Not found</p>
      <h1 className="mt-5 font-display text-5xl font-semibold tracking-[-.07em] max-sm:text-4xl">This page wandered off.</h1>
      <p className="mx-auto mt-4 max-w-md text-base leading-7 text-muted">
        The link may have changed. Head back home and keep exploring.
      </p>
      <Link className="mx-auto mt-7 inline-flex min-h-12 items-center rounded-xl bg-ink px-6 text-sm font-semibold text-page" to="/">
        Back to Falqen
      </Link>
    </main>
  )
}

export default NotFoundPage
