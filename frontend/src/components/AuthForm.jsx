import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { storeAuth } from '../utils/authStorage'

const API_URL = (import.meta.env.VITE_AUTH_API_URL || '/api/auth').replace(/\/+$/, '')

function AuthForm({ mode }) {
  const isSignup = mode === 'signup'
  const navigate = useNavigate()
  const [values, setValues] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setLoading(true)

    try {
      const response = await fetch(`${API_URL}/${isSignup ? 'register' : 'login'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(isSignup ? values : { email: values.email, password: values.password }),
      })
      const result = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(result?.message || result?.error || `Request failed (${response.status}).`)
      }

      if (!result?.response || !result?.accessToken || !result?.refreshToken || !Number(result?.expiresIn)) {
        throw new Error('The authentication service returned an invalid response.')
      }

      storeAuth({ ...result, expiresAt: Date.now() + Number(result.expiresIn) })
      navigate('/dashboard')
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Unable to sign in. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  function updateField(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  return (
    <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
      {isSignup && (
        <label className="grid gap-2 text-sm font-medium">
          Username
          <input className="h-11 rounded-lg border border-slate-300 px-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" autoComplete="username" minLength="3" maxLength="50" name="username" onChange={updateField} required value={values.username} />
        </label>
      )}
      <label className="grid gap-2 text-sm font-medium">
        Email
        <input className="h-11 rounded-lg border border-slate-300 px-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" autoComplete="email" name="email" onChange={updateField} required type="email" value={values.email} />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Password
        <input className="h-11 rounded-lg border border-slate-300 px-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength={isSignup ? '8' : undefined} maxLength="72" name="password" onChange={updateField} required type="password" value={values.password} />
      </label>
      {error && <p className="text-sm text-red-600" role="alert">{error}</p>}
      <button className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 text-sm font-semibold text-white transition hover:bg-indigo-800 disabled:cursor-wait disabled:opacity-60" disabled={loading} type="submit">
        {loading ? 'Please wait...' : isSignup ? 'Create account' : 'Sign in'}
      </button>
      <p className="text-center text-sm text-slate-600">
        {isSignup ? 'Already have an account? ' : 'New to Falqen? '}
        <Link className="font-semibold text-indigo-700 hover:underline" to={isSignup ? '/login' : '/signup'}>
          {isSignup ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </form>
  )
}

export default AuthForm
