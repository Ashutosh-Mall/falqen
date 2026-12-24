import { useState } from 'react'

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = 'text',
  autoComplete,
  minLength,
  maxLength,
}) {
  return (
    <label className="grid gap-2 text-sm font-medium text-ink-soft">
      {label}
      <input
        className="h-12 w-full min-w-0 rounded-xl border border-line bg-page px-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-accent focus:ring-4 focus:ring-accent/15"
        autoComplete={autoComplete}
        maxLength={maxLength}
        minLength={minLength}
        name={name}
        onChange={onChange}
        placeholder={placeholder}
        required
        type={type}
        value={value}
      />
    </label>
  )
}

function AuthForm({ mode, isLoading, onSubmit, onStatusClear }) {
  const [values, setValues] = useState({ username: '', email: '', password: '' })
  const isSignup = mode === 'register'

  function handleChange(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
    onStatusClear()
  }

  function handleSubmit(event) {
    event.preventDefault()
    const credentials = isSignup
      ? values
      : { email: values.email, password: values.password }
    onSubmit(credentials)
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      {isSignup && (
        <div className="grid gap-5 md:grid-cols-2">
          <Field
            autoComplete="username"
            label="Username"
            maxLength={50}
            minLength={3}
            name="username"
            onChange={handleChange}
            placeholder="Choose a username"
            value={values.username}
          />
          <Field
            autoComplete="email"
            label="Email"
            name="email"
            onChange={handleChange}
            placeholder="you@example.com"
            type="email"
            value={values.email}
          />
        </div>
      )}
      {!isSignup && (
        <Field
          autoComplete="email"
          label="Email"
          name="email"
          onChange={handleChange}
          placeholder="you@example.com"
          type="email"
          value={values.email}
        />
      )}
      <Field
        autoComplete={isSignup ? 'new-password' : 'current-password'}
        label="Password"
        maxLength={72}
        minLength={isSignup ? 8 : undefined}
        name="password"
        onChange={handleChange}
        placeholder={isSignup ? 'At least 8 characters' : 'Enter your password'}
        type="password"
        value={values.password}
      />
      <button
        className="mt-1 inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-5 text-sm font-semibold text-page transition hover:-translate-y-0.5 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-wait disabled:opacity-60"
        disabled={isLoading}
        type="submit"
      >
        {isLoading ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'}
      </button>
      <p className="text-center text-xs leading-5 text-muted">
        {isSignup
          ? 'You can connect a repository after creating your account.'
          : 'Sign in to pick up where you left off.'}
      </p>
    </form>
  )
}

export default AuthForm
