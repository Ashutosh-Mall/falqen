import { FiArrowLeft } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import AuthForm from '../components/AuthForm'
import AuthCanvas from '../components/AuthCanvas'

function SignupPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-4 py-5 sm:px-6 sm:py-8">
      <div className="mx-auto grid min-h-[calc(100vh-40px)] max-w-6xl items-center gap-6 sm:min-h-[calc(100vh-64px)] lg:grid-cols-2 lg:gap-10">
        <AuthCanvas />
        <section className="mx-auto w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <Link className="text-xl font-bold text-slate-900" to="/">falqen</Link>
            <Link className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-200 px-3 text-sm font-medium text-slate-700 transition hover:border-indigo-600/50 hover:text-indigo-700" to="/">
              <FiArrowLeft aria-hidden="true" /> Back to home
            </Link>
          </div>
          <h1 className="mt-8 text-3xl font-bold tracking-tight text-slate-900">Create your account</h1>
          <p className="mt-2 text-sm text-slate-600">A few details and you are ready to get started.</p>
          <AuthForm mode="signup" />
        </section>
      </div>
    </main>
  )
}

export default SignupPage
