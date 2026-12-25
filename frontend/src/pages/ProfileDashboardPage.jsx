import { useEffect, useState } from 'react'
import { FiUser } from 'react-icons/fi'
import { getAuth } from '../utils/authStorage'

const CACHE_KEY = 'falqen_profile'
const EMPTY_PROFILE = { fullName: '', bio: '', avatarUrl: '' }

function ProfileDashboardPage() {
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState(EMPTY_PROFILE)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    async function loadProfile() {
      try {
        const token = getAuth()?.accessToken

        const response = await fetch('/api/user/profile', {
          headers: { Authorization: `Bearer ${token}` },
        })

        const result = await response.json().catch(() => null)

        if (response.status === 404) {
          localStorage.removeItem(CACHE_KEY)
          setForm({
            ...EMPTY_PROFILE,
            fullName: getAuth()?.response?.username || '',
          })
          return
        }

        if (!response.ok) {
          throw new Error(result?.message || 'Could not load profile.')
        }

        localStorage.setItem(CACHE_KEY, JSON.stringify(result))
        setProfile(result)
        setForm(result)
      } catch (err) {
        setError(err.message || 'Could not load profile.')
      } finally {
        setLoading(false)
      }
    }

    loadProfile()
  }, [])

  function updateField(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function saveProfile(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    setMessage('')

    try {
      const response = await fetch('/api/user/profile', {
        method: profile ? 'PUT' : 'POST',
        headers: {
          Authorization: `Bearer ${getAuth()?.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      const result = await response.json().catch(() => null)

      if (!response.ok) {
        throw new Error(result?.message || 'Could not save profile.')
      }

      localStorage.setItem(CACHE_KEY, JSON.stringify(result))
      setProfile(result)
      setForm(result)
      setEditing(false)
      setMessage('Profile saved.')
    } catch (err) {
      setError(err.message || 'Could not save profile.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-indigo-700">Your profile</p>
          <p className="mt-1 text-sm text-slate-600">
            {profile ? 'Your saved profile details.' : 'Add your name, bio, and avatar.'}
          </p>
        </div>

        {!loading && !editing && (
          <button
            onClick={() => setEditing(true)}
            className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-semibold text-white"
          >
            {profile ? 'Update profile' : 'Create profile'}
          </button>
        )}
      </div>

      {loading && <p className="mt-5 text-sm">Loading profile...</p>}

      {profile && !editing && (
        <article className="mt-5 flex gap-4 border-t pt-5">
          <span className="grid size-16 shrink-0 place-items-center rounded-full bg-indigo-50 text-indigo-700">
            {profile.avatarUrl ? (
              <img
                src={profile.avatarUrl}
                alt="Profile"
                className="size-16 rounded-full object-cover"
              />
            ) : (
              <FiUser size={24} />
            )}
          </span>

          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {profile.fullName}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {profile.bio || 'No bio added yet.'}
            </p>
          </div>
        </article>
      )}

      {!loading && !profile && !editing && (
        <p className="mt-5 border-t pt-5 text-sm text-slate-600">
          You haven't created a profile yet.
        </p>
      )}

      {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      {message && <p className="mt-4 text-sm text-indigo-700">{message}</p>}

      {editing && (
        <form onSubmit={saveProfile} className="mt-5 grid gap-5 border-t pt-5">
          <label className="grid gap-2 text-sm font-medium">
            Full name
            <input
              className="h-11 rounded-lg border px-3"
              name="fullName"
              value={form.fullName}
              onChange={updateField}
              maxLength={100}
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Bio
            <textarea
              className="min-h-24 rounded-lg border px-3 py-2"
              name="bio"
              value={form.bio}
              onChange={updateField}
              maxLength={500}
            />
          </label>

          <label className="grid gap-2 text-sm font-medium">
            Avatar URL
            <input
              className="h-11 rounded-lg border px-3"
              name="avatarUrl"
              type="url"
              value={form.avatarUrl}
              onChange={updateField}
              required
            />
          </label>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-indigo-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save profile'}
            </button>

            <button
              type="button"
              onClick={() => {
                setForm(profile || EMPTY_PROFILE)
                setEditing(false)
                setError('')
              }}
              className="rounded-lg border px-5 py-2 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </section>
  )
}

export default ProfileDashboardPage