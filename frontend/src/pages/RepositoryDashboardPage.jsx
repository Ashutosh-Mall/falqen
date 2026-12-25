import { useEffect, useState } from 'react'
import { FiExternalLink, FiGithub } from 'react-icons/fi'
import { getAuth } from '../utils/authStorage'

const CACHE_KEY = 'falqen_github_account'

function RepositoryDashboardPage() {
  const [account, setAccount] = useState(null)
  const [username, setUsername] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadAccount() {
      try {
        const response = await fetch('/api/user/github/account', {
          headers: {
            Authorization: `Bearer ${getAuth()?.accessToken}`,
          },
        })

        const result = await response.json().catch(() => null)

        if (response.status === 404) {
          localStorage.removeItem(CACHE_KEY)
          return
        }

        if (!response.ok) {
          throw new Error(result?.message || 'Could not load GitHub account.')
        }

        localStorage.setItem(CACHE_KEY, JSON.stringify(result))
        setAccount(result)
        setUsername(result.githubUsername || '')
      } catch (err) {
        setError(err.message || 'Could not load repositories.')
      } finally {
        setLoading(false)
      }
    }

    loadAccount()
  }, [])

  async function linkAccount(event) {
    event.preventDefault()
    setSaving(true)
    setError('')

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

      if (!response.ok) {
        throw new Error(result?.message || 'Could not connect GitHub.')
      }

      localStorage.setItem(CACHE_KEY, JSON.stringify(result))
      setAccount(result)
    } catch (err) {
      setError(err.message || 'Could not connect GitHub.')
    } finally {
      setSaving(false)
    }
  }

  const repositories = account?.repositories || []

  return (
    <section>
      <p className="text-sm font-medium text-indigo-700">Workspace</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950">Repositories</h1>
      <p className="mt-2 text-slate-600">
        Connect your GitHub username to see its public repositories.
      </p>

      {error && <p className="mt-5 text-sm text-red-600">{error}</p>}

      {loading && <p className="mt-6 text-sm text-slate-600">Loading repositories...</p>}

      {!loading && !account && (
        <form onSubmit={linkAccount} className="mt-6 flex max-w-xl flex-col gap-3 sm:flex-row">
          <input
            className="h-11 flex-1 rounded-lg border px-3"
            placeholder="GitHub username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <button
            disabled={saving}
            className="rounded-lg bg-indigo-700 px-5 py-2 text-white disabled:opacity-60"
          >
            {saving ? 'Connecting...' : 'Connect GitHub'}
          </button>
        </form>
      )}

      {account && (
        <>
          <div className="mt-6 flex items-center gap-3 rounded-2xl border bg-white p-5">
            <FiGithub size={22} className="text-indigo-700" />
            <div>
              <p className="font-semibold">@{account.githubUsername}</p>
              <p className="text-sm text-slate-600">
                {repositories.length} repositories
              </p>
            </div>
          </div>

          {repositories.length === 0 ? (
            <p className="mt-6 rounded-xl border bg-white p-5 text-sm text-slate-600">
              No repositories found.
            </p>
          ) : (
            <div className="mt-5 grid gap-3 md:grid-cols-2">
              {repositories.map((repo) => (
                <article key={repo.githubRepoId} className="rounded-2xl border bg-white p-5">
                  <div className="flex justify-between gap-3">
                    <h2 className="break-all font-semibold">{repo.fullName || repo.name}</h2>
                    <span className="text-xs text-slate-600">
                      {repo.isPrivate ? 'Private' : 'Public'}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-600">
                    {repo.description || 'No description provided.'}
                  </p>

                  <a
                    href={repo.repositoryUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-indigo-700 hover:underline"
                  >
                    Open repository <FiExternalLink />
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