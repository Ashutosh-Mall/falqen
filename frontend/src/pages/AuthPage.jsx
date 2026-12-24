import { FiCheck, FiGitBranch, FiMessageCircle } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import AuthForm from '../components/auth/AuthForm'
import FalconLogo from '../components/FalconLogo'

const benefits = [
  { icon: FiGitBranch, text: 'Keep your projects close' },
  { icon: FiMessageCircle, text: 'Ask better questions about your code' },
  { icon: FiCheck, text: 'Get ready to explain what you build' },
]

function AuthPage({ mode, user, status, onSubmit, onLogout, onStatusClear }) {
  const navigate = useNavigate()
  const isSignup = mode === 'register'

  async function handleSubmit(values) {
    const success = await onSubmit(values)
    if (success) {
      navigate('/')
    }
  }

  return (
    <main className="mx-auto grid min-h-[calc(100svh-80px)] w-[min(1180px,calc(100%-48px))] grid-cols-[1.08fr_.92fr] items-center gap-14 py-14 max-lg:gap-9 max-md:grid-cols-1 max-md:min-h-[calc(100svh-64px)] max-md:py-10 max-sm:w-[calc(100%-36px)] max-sm:py-7 [@media(max-height:800px)]:py-4">
      <section className="relative flex min-h-[540px] flex-col justify-between overflow-hidden rounded-[28px] border border-line bg-soft p-10 max-md:min-h-[500px] max-md:p-8 max-sm:rounded-2xl max-sm:p-6 [@media(max-height:800px)]:min-h-[500px]">
        <div className="absolute -right-20 -top-20 size-72 rounded-full border border-line-strong/70" />
        <div className="absolute -right-5 -top-5 size-44 rounded-full border border-dashed border-line-strong/70" />
        <div className="relative">
          <Link className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-2 text-xs font-semibold text-ink-soft transition hover:border-accent hover:text-accent" to="/">
            <span aria-hidden="true">←</span> Back to home
          </Link>
          <div className="mt-12 max-md:mt-8">
            <p className="font-mono text-xs uppercase tracking-[.14em] text-accent">A clearer view of your work</p>
            <h1 className="mt-5 max-w-[560px] font-display text-[clamp(44px,6vw,72px)] font-semibold leading-[1.04] tracking-[-.07em]">
              {isSignup
                ? <>Make yourself<br /><span className="text-accent">at home.</span></>
                : <>Good to have<br />you <span className="text-accent">back.</span></>}
            </h1>
            <p className="mt-6 max-w-[440px] text-base leading-7 text-muted">
              {isSignup
                ? 'Create your Falqen account and bring the projects you want to understand a little better.'
                : 'Pick up where you left off and spend more time understanding the work you care about.'}
            </p>
          </div>
        </div>
        <div className="relative mt-12 border-t border-line-strong pt-6 max-md:mt-9">
          <p className="mb-4 font-mono text-[10px] uppercase tracking-[.12em] text-muted">A good place to start</p>
          <ul className="grid gap-3">
            {benefits.map(({ icon: Icon, text }) => (
              <li className="flex items-center gap-3 text-sm text-ink-soft" key={text}>
                <span className="grid size-8 place-items-center rounded-lg bg-surface text-accent">
                  <Icon className="size-4" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="flex min-h-[710px] w-full max-w-[470px] flex-col justify-center justify-self-end max-md:mx-auto max-md:max-w-[560px] [@media(max-height:800px)]:min-h-0">
        {user ? (
          <section className="flex flex-col items-center rounded-2xl border border-line bg-surface px-8 py-10 text-center shadow-[0_24px_70px_rgba(37,34,24,.08)]">
            <FalconLogo compact />
            <h2 className="mt-5 font-display text-2xl font-semibold tracking-[-.04em]">You’re signed in.</h2>
            <p className="mt-2 text-sm text-muted">{user.username || user.email}</p>
            <Link className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-ink px-6 text-sm font-semibold text-page" to="/">
              Go to home
            </Link>
            <button className="mt-4 text-sm font-semibold text-muted hover:text-accent" type="button" onClick={onLogout}>
              Sign out
            </button>
          </section>
        ) : (
          <>
            <div className="flex rounded-t-2xl border border-line border-b-0 bg-soft p-1.5">
              <Link
                aria-current={!isSignup ? 'page' : undefined}
                className={`flex-1 rounded-xl px-4 py-3 text-center text-sm font-semibold ${!isSignup ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'}`}
                onClick={onStatusClear}
                to="/login"
              >
                Sign in
              </Link>
              <Link
                aria-current={isSignup ? 'page' : undefined}
                className={`flex-1 rounded-xl px-4 py-3 text-center text-sm font-semibold ${isSignup ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink'}`}
                onClick={onStatusClear}
                to="/register"
              >
                Create account
              </Link>
            </div>
            <section className="flex min-h-[610px] flex-col justify-center rounded-b-2xl border border-line bg-surface px-8 py-9 shadow-[0_24px_70px_rgba(37,34,24,.08)] max-sm:px-5 max-sm:py-7 [@media(max-height:800px)]:min-h-[540px]">
              <div className="mb-7 flex flex-col items-center text-center">
                <FalconLogo />
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-.045em]">
                  {isSignup ? 'Create your account' : 'Sign in to Falqen'}
                </h2>
                <p className="mt-2 text-sm text-muted">
                  {isSignup ? 'A few details and you’re ready to go.' : 'Good to have you back. Let’s get you in.'}
                </p>
              </div>
              <AuthForm key={mode} mode={mode} isLoading={status?.type === 'loading'} onSubmit={handleSubmit} onStatusClear={onStatusClear} />
              {status && (
                <p className={`mt-5 rounded-xl border px-4 py-3 text-sm leading-6 ${status.type === 'error' ? 'border-red-800 bg-red-950/60 text-red-200' : status.type === 'success' ? 'border-green/50 bg-green/10 text-green' : 'border-line bg-soft text-muted'}`} role={status.type === 'error' ? 'alert' : 'status'}>
                  {status.message}
                </p>
              )}
            </section>
            <p className="mt-5 text-center text-xs text-muted">Built around the projects you work on.</p>
          </>
        )}
      </div>
    </main>
  )
}

export default AuthPage
