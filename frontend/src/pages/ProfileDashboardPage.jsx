import { useEffect, useState } from 'react'
import { FiUser } from 'react-icons/fi'
import { getAuth } from '../utils/authStorage'

const CACHE_KEY = 'falqen_profile'
const EMPTY_PROFILE = { fullName: '', bio: '', avatarUrl: '' }

function readProfileCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || 'null')
  } catch {
    localStorage.removeItem(CACHE_KEY)
    return null
  }
}

function ProfileDashboardPage() {
  const [profile, setProfile] = useState(readProfileCache)
  const [form, setForm] = useState(() => readProfileCache() || EMPTY_PROFILE)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [avatarError, setAvatarError] = useState(false)

  useEffect(() => {
    let active = true

    async function loadProfile() {
      try {
        const token = getAuth()?.accessToken
        const response = await fetch('/api/user/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })
        const result = await response.json().catch(() => null)

        if (response.status === 404) {
          localStorage.removeItem(CACHE_KEY)
          if (active) {
            const username = getAuth()?.response?.username || ''
            setProfile(null)
            setForm({ ...EMPTY_PROFILE, fullName: username })
            setMessage('Add your profile details below.')
          }
          return
        }
        if (!response.ok) throw new Error(result?.message || `Could not load profile (${response.status}).`)

        localStorage.setItem(CACHE_KEY, JSON.stringify(result))
        if (active) {
          setProfile(result)
          setAvatarError(false)
          setForm({ fullName: result.fullName || '', bio: result.bio || '', avatarUrl: result.avatarUrl || '' })
        }
      } catch (requestError) {
        if (active) setError(requestError instanceof Error ? requestError.message : 'Could not load profile.')
      } finally {
        if (active) setLoading(false)
      }
    }

    loadProfile()
    return () => { active = false }
  }, [])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function saveProfile(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setSaving(true)

    try {
      const token = getAuth()?.accessToken
      const response = await fetch('/api/user/profile', {
        method: profile ? 'PUT' : 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })
      const result = await response.json().catch(() => null)
      if (!response.ok) throw new Error(result?.message || `Could not save profile (${response.status}).`)

      localStorage.setItem(CACHE_KEY, JSON.stringify(result))
      setProfile(result)
      setAvatarError(false)
      setMessage('Profile saved.')
      setEditing(false)
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Could not save profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-indigo-700">Your profile</p>
          <p className="mt-1 text-sm text-slate-600">
            {profile ? 'Your saved profile details.' : 'Add your name, bio, and avatar.'}
          </p>
        </div>
        {!editing && !loading && (
          <button
            className="min-h-10 rounded-lg bg-indigo-700 px-4 text-sm font-semibold text-white hover:bg-indigo-800"
            onClick={() => {
              setError('')
              setMessage('')
              setEditing(true)
            }}
            type="button"
          >
            {profile ? 'Update profile' : 'Create profile'}
          </button>
        )}
        {editing && profile && (
          <button
            className="min-h-10 rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
            onClick={() => {
              setForm({
                fullName: profile.fullName || '',
                bio: profile.bio || '',
                avatarUrl: profile.avatarUrl || '',
              })
              setError('')
              setEditing(false)
            }}
            type="button"
          >
            Cancel
          </button>
        )}
      </div>

      {loading && <p className="mt-5 text-sm text-slate-600">Loading profile…</p>}
      {profile && !editing && (
        <article className="mt-5 flex items-start gap-4 border-t border-slate-100 pt-5">
          <span className="relative grid size-16 shrink-0 place-items-center overflow-hidden rounded-full bg-indigo-50 text-indigo-700">
            <FiUser size={24} aria-hidden="true" />
            {profile.avatarUrl && !avatarError && (
              <img
                className="absolute inset-0 size-full object-cover"
                src={profile.avatarUrl}
                alt={`${profile.fullName}'s avatar`}
                onError={() => setAvatarError(true)}
              />
            )}
          </span>
          <div className="min-w-0">
            <h2 className="break-words text-lg font-semibold text-slate-900">{profile.fullName}</h2>
            <p className="mt-1 break-words text-sm leading-6 text-slate-600">{profile.bio || 'No bio added yet.'}</p>
          </div>
        </article>
      )}
      {!loading && !profile && !editing && (
        <p className="mt-5 border-t border-slate-100 pt-5 text-sm text-slate-600">You haven’t created a profile yet.</p>
      )}
      {error && <p className="mt-4 text-sm text-red-600" role="alert">{error}</p>}
      {message && <p className="mt-4 text-sm text-indigo-700" role="status">{message}</p>}

      {editing && (
        <form className="mt-5 grid gap-5 border-t border-slate-100 pt-5" onSubmit={saveProfile}>
          <label className="grid gap-2 text-sm font-medium text-slate-800">
            Full name
            <input className="h-11 rounded-lg border border-slate-300 px-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" maxLength="100" name="fullName" onChange={updateField} required value={form.fullName} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-800">
            Bio
            <textarea className="min-h-24 rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" maxLength="500" name="bio" onChange={updateField} value={form.bio} />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-800">
            Avatar URL
            <input className="h-11 rounded-lg border border-slate-300 px-3 outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100" maxLength="500" name="avatarUrl" onChange={updateField} required type="url" value={form.avatarUrl} />
          </label>
          <button className="min-h-11 justify-self-start rounded-lg bg-indigo-700 px-5 text-sm font-semibold text-white hover:bg-indigo-800 disabled:opacity-60" disabled={saving} type="submit">
            {saving ? 'Saving…' : profile ? 'Save changes' : 'Create profile'}
          </button>
        </form>
      )}
    </section>
  )
}

export default ProfileDashboardPage
