import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const emptyProfile = {
  name: '',
  email: '',
  bio: '',
  location: '',
  profilePictureUrl: '',
  interests: [],
  skillsOffered: [],
  skillsWanted: [],
}

function TagEditor({ label, values, onChange }) {
  const [draft, setDraft] = useState('')

  function addTag(event) {
    event.preventDefault()
    const clean = draft.trim()
    if (!clean) return
    if (values.some((value) => value.toLowerCase() === clean.toLowerCase())) return
    if (values.length >= 20) return
    onChange([...values, clean])
    setDraft('')
  }

  return (
    <div className="profile-field profile-tag-editor">
      <span>{label}</span>
      <div className="profile-tags">
        {values.map((value) => (
          <span className="profile-tag editable-tag" key={value}>
            {value}
            <button
              aria-label={`Remove ${value}`}
              onClick={() => onChange(values.filter((item) => item !== value))}
              type="button"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <div className="profile-tag-add">
        <input
          maxLength={50}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') addTag(event)
          }}
          placeholder={`Add ${label.toLowerCase()}`}
          value={draft}
        />
        <button className="button button-secondary" onClick={addTag} type="button">Add</button>
      </div>
    </div>
  )
}

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, loading, logout, setUser } = useAuth()
  const [profile, setProfile] = useState(emptyProfile)
  const [draft, setDraft] = useState(emptyProfile)
  const [editing, setEditing] = useState(false)
  const [pageLoading, setPageLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [photoSaving, setPhotoSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [photoError, setPhotoError] = useState('')

  useEffect(() => {
    if (loading) return
    if (!user) return

    let active = true
    async function loadProfile() {
      try {
        const response = await fetch('/api/users/profile', { credentials: 'include' })
        const data = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error(data.message || 'Unable to load profile')
        if (active) {
          setProfile(data.user)
          setDraft(data.user)
        }
      } catch (loadError) {
        if (active) setError(loadError.message)
      } finally {
        if (active) setPageLoading(false)
      }
    }
    loadProfile()
    return () => { active = false }
  }, [loading, user])

  if (loading) return <main className="profile-status">Loading account…</main>
  if (!user) return <Navigate replace to="/login" />

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  function startEditing() {
    setDraft(profile)
    setEditing(true)
    setMessage('')
    setError('')
  }

  function updateField(event) {
    setDraft((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function saveProfile(event) {
    event.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')
    try {
      const response = await fetch('/api/users/profile', {
        method: 'PUT',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: draft.name,
          bio: draft.bio,
          location: draft.location,
          interests: draft.interests,
          skillsOffered: draft.skillsOffered,
          skillsWanted: draft.skillsWanted,
        }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || 'Unable to update profile')
      setProfile(data.user)
      setDraft(data.user)
      setEditing(false)
      setUser((current) => ({ ...current, name: data.user.name, profilePictureUrl: data.user.profilePictureUrl }))
      setMessage('Profile updated successfully.')
    } catch (saveError) {
      setError(saveError.message)
    } finally {
      setSaving(false)
    }
  }

  async function uploadPhoto(event) {
    const file = event.target.files?.[0]
    if (!file) return
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setPhotoError('Choose a JPEG, PNG or WebP image.')
      event.target.value = ''
      return
    }
    if (file.size > 2 * 1024 * 1024) {
      setPhotoError('Profile image must be 2 MB or smaller.')
      event.target.value = ''
      return
    }

    setPhotoSaving(true)
    setPhotoError('')
    setMessage('')
    const formData = new FormData()
    formData.append('photo', file)
    try {
      const response = await fetch('/api/users/profile/photo', {
        method: 'POST',
        credentials: 'include',
        body: formData,
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || 'Unable to upload profile picture')
      setProfile(data.user)
      setDraft(data.user)
      setUser((current) => ({ ...current, profilePictureUrl: data.user.profilePictureUrl }))
      setMessage('Profile picture updated successfully.')
    } catch (uploadError) {
      setPhotoError(uploadError.message)
    } finally {
      setPhotoSaving(false)
      event.target.value = ''
    }
  }

  const shown = editing ? draft : profile

  return (
    <>
      <Navbar
        onLogin={() => navigate('/login')}
        onJoin={() => navigate('/register')}
        onLogout={handleLogout}
      />
      <main className="profile-page">
        <div className="profile-container">
          {pageLoading ? (
            <p className="profile-status">Loading profile…</p>
          ) : (
            <>
              {message && <p className="profile-success" role="status">{message}</p>}
              {error && <p className="profile-error" role="alert">{error}</p>}

              <section className="profile-header-card">
                <div className="profile-photo-wrap">
                  {profile.profilePictureUrl ? (
                    <img alt={`${profile.name}'s profile`} className="profile-photo" src={profile.profilePictureUrl} />
                  ) : (
                    <div className="profile-photo profile-photo-placeholder" aria-label="No profile picture">
                      {profile.name?.charAt(0)?.toUpperCase() || 'S'}
                    </div>
                  )}
                  <label className="profile-photo-button">
                    {photoSaving ? 'Uploading…' : 'Change photo'}
                    <input
                      accept="image/jpeg,image/png,image/webp"
                      disabled={photoSaving}
                      onChange={uploadPhoto}
                      type="file"
                    />
                  </label>
                  {photoError && <small className="profile-photo-error" role="alert">{photoError}</small>}
                </div>
                <div className="profile-heading">
                  <span className="eyebrow">Your profile</span>
                  <h1>{profile.name || 'Skill Circle member'}</h1>
                  <p>{profile.location || 'Location not added'}</p>
                  {!editing && (
                    <button className="button button-primary" onClick={startEditing} type="button">Edit Profile</button>
                  )}
                </div>
              </section>

              {editing ? (
                <form className="profile-edit-card" onSubmit={saveProfile}>
                  <h2>Edit profile</h2>
                  <label className="profile-field">
                    <span>Name</span>
                    <input maxLength={80} name="name" onChange={updateField} required value={draft.name || ''} />
                  </label>
                  <label className="profile-field">
                    <span>Email <small>(read-only)</small></span>
                    <input readOnly value={draft.email || ''} />
                  </label>
                  <label className="profile-field">
                    <span>Bio</span>
                    <textarea maxLength={500} name="bio" onChange={updateField} value={draft.bio || ''} />
                  </label>
                  <label className="profile-field">
                    <span>Location</span>
                    <input maxLength={100} name="location" onChange={updateField} value={draft.location || ''} />
                  </label>
                  <TagEditor
                    label="Interests"
                    onChange={(values) => setDraft((current) => ({ ...current, interests: values }))}
                    values={draft.interests || []}
                  />
                  <TagEditor
                    label="Skills offered"
                    onChange={(values) => setDraft((current) => ({ ...current, skillsOffered: values }))}
                    values={draft.skillsOffered || []}
                  />
                  <TagEditor
                    label="Skills wanted"
                    onChange={(values) => setDraft((current) => ({ ...current, skillsWanted: values }))}
                    values={draft.skillsWanted || []}
                  />
                  <div className="profile-form-actions">
                    <button className="button button-secondary" onClick={() => setEditing(false)} type="button">Cancel</button>
                    <button className="button button-primary" disabled={saving} type="submit">
                      {saving ? 'Saving…' : 'Save changes'}
                    </button>
                  </div>
                </form>
              ) : (
                <section className="profile-details-card">
                  <div className="profile-detail-grid">
                    <div className="profile-detail"><span>Email</span><strong>{profile.email}</strong></div>
                    <div className="profile-detail"><span>Location</span><strong>{profile.location || 'Not added'}</strong></div>
                  </div>
                  <div className="profile-detail">
                    <span>Bio</span>
                    <p>{profile.bio || 'No bio added yet.'}</p>
                  </div>
                  {[
                    ['Interests', profile.interests],
                    ['Skills offered', profile.skillsOffered],
                    ['Skills wanted', profile.skillsWanted],
                  ].map(([label, values]) => (
                    <div className="profile-detail" key={label}>
                      <span>{label}</span>
                      <div className="profile-tags">
                        {values?.length ? values.map((value) => (
                          <span className="profile-tag" key={value}>{value}</span>
                        )) : <small>None added</small>}
                      </div>
                    </div>
                  ))}
                </section>
              )}
            </>
          )}
        </div>
      </main>
    </>
  )
}
