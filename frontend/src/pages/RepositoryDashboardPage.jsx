import { useEffect, useMemo, useState } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { getAuth } from '../utils/authStorage'

const CACHE_KEY = 'falqen_github_account'

function readAccountCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
  } catch {
    localStorage.removeItem(CACHE_KEY)
    return null
  }
}

function RepositoryDashboardPage() {
  const [account, setAccount] = useState(readAccountCache)
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadAccount() {
      try {
        const response = await fetch('/api/user/github/account', {
          headers: { Authorization: `Bearer ${getAuth()?.accessToken}` },
        })
        const result = await response.json().catch(() => null)

        if (response.status === 404) {
          localStorage.removeItem(CACHE_KEY)
          if (active) setAccount(null)
          return
        }
        if (!response.ok) throw new Error(result?.message || `Could not load GitHub account (${response.status}).`)

        localStorage.setItem(CACHE_KEY, JSON.stringify(result))
        if (active) {
          setAccount(result)
          setUsername(result.githubUsername || '')
        }
      } catch (requestError) {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Could not load repositories.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadAccount()
    return () => { active = false }
  }, [])

  const repositories = useMemo(() => Array.isArray(account?.repositories) ? account.repositories : [], [account])

  async function linkAccount(event) {
    event.preventDefault()
    setError('')
    setSaving(true)

    try {
      const response = await fetch('/api/user/github/account', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${getAuth()?.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ githubUsername: username.trim() }),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || `Could not link GitHub (${response.status}).`)

      localStorage.setItem(CACHE_KEY, JSON.stringify(result))
      setAccount(result)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not link GitHub.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section>
      <p className="text-sm font-medium text-indigo-700">Workspace</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">Repositories</h1>
      <p className="mt-2 text-slate-600">Connect your GitHub username to see its public repositories.</p>

      {error && <p className="mt-5 rounded-lg border border-slate-200 bg-white p-3 text-sm text-red-600" role="alert">{error}</p>}
      {loading && <p className="mt-6 text-sm text-slate-600">Loading repositories…</p>}

      {!loading && !account && (
        <form className="mt-6 flex max-w-xl flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row" onSubmit={linkAccount}>
          <input className="h-11 min-w-0 flex-1 rounded-lg border border-slate-300 px-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" aria-label="GitHub username" onChange={(event) => setUsername(event.target.value)} placeholder="GitHub username" required value={username} />
          <button className="min-h-11 rounded-lg bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-60" disabled={saving} type="submit">
            {saving ? 'Connecting…' : 'Connect GitHub'}
          </button>
        </form>
      )}

      {account && (
        <>
          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-white p-5">
            <FiGithub className="text-indigo-700" size={22} />
            <div>
              <p className="font-semibold text-slate-900">@{account.githubUsername}</p>
              <p className="text-sm text-slate-600">{repositories.length} repositories</p>
            </div>
          </div>
          {repositories.length === 0 ? (
            <p className="mt-6 rounded-xl border border-slate-200 bg-white p-5 text-sm text-slate-600">No repositories found.</p>
          ) : (
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {repositories.map((repository) => (
                <article className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5" key={repository.githubRepoId}>
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="break-all font-semibold text-slate-900">{repository.fullName || repository.name}</h2>
                    <span className="shrink-0 text-xs text-slate-600">{repository.isPrivate ? 'Private' : 'Public'}</span>
                  </div>
                  <p className="mt-2 min-h-10 text-sm text-slate-600">{repository.description || 'No description provided.'}</p>
                  <a className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-700 hover:underline" href={repository.repositoryUrl} target="_blank" rel="noreferrer">
                    Open repository <FiExternalLink aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default RepositoryDashboardPage
