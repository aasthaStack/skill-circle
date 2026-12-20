import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Brand from '../components/Brand.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function LoginPage() {
  return <AuthForm mode="login" />
}

export function RegisterPage() {
  return <AuthForm mode="register" />
}

function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [visible, setVisible] = useState(false)
  const [confirmVisible, setConfirmVisible] = useState(false)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  function updateValue(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function validate() {
    const nextErrors = {}
    if (isRegister && !values.name.trim()) nextErrors.name = 'Full name is required.'
    if (!values.email.trim()) nextErrors.email = 'Email is required.'
    else if (!emailPattern.test(values.email.trim())) nextErrors.email = 'Enter a valid email address.'
    if (!values.password) nextErrors.password = 'Password is required.'
    else if (values.password.length < 8) nextErrors.password = 'Password must be at least 8 characters.'
    if (isRegister) {
      if (!values.confirmPassword) nextErrors.confirmPassword = 'Please confirm your password.'
      else if (values.confirmPassword !== values.password) nextErrors.confirmPassword = 'Passwords do not match.'
    }
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function submit(event) {
    event.preventDefault()
    setMessage('')
    if (!validate()) return

    setSubmitting(true)
    try {
      const response = await fetch(`/api/auth/${mode}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      })
      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        setMessage(data.message || 'Unable to continue. Please try again.')
        return
      }

      setUser(data.user)
      setMessage(isRegister ? 'Account created successfully.' : 'Signed in successfully.')
      window.setTimeout(() => navigate('/', { replace: true }), 350)
    } catch {
      setMessage('Unable to connect. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="auth-title">
        <Brand />
        <div className="auth-heading">
          <span className="eyebrow">{isRegister ? 'Join the community' : 'Welcome back'}</span>
          <h1 id="auth-title">{isRegister ? 'Create your account' : 'Sign in to Skill Circle'}</h1>
          <p>{isRegister ? 'Share what you know and discover what to learn.' : 'Continue your Skill Circle journey.'}</p>
        </div>

        <form className="auth-form" noValidate onSubmit={submit}>
          {isRegister && (
            <label className="auth-field">
              <span>Full name</span>
              <input
                autoComplete="name"
                name="name"
                onChange={updateValue}
                value={values.name}
              />
              {errors.name && <small role="alert">{errors.name}</small>}
            </label>
          )}

          <label className="auth-field">
            <span>Email</span>
            <input
              autoComplete="email"
              inputMode="email"
              name="email"
              onChange={updateValue}
              type="email"
              value={values.email}
            />
            {errors.email && <small role="alert">{errors.email}</small>}
          </label>

          <label className="auth-field">
            <span>Password</span>
            <div className="password-control">
              <input
                autoComplete={isRegister ? 'new-password' : 'current-password'}
                name="password"
                onChange={updateValue}
                type={visible ? 'text' : 'password'}
                value={values.password}
              />
              <button
                aria-label={visible ? 'Hide password' : 'Show password'}
                onClick={() => setVisible((current) => !current)}
                type="button"
              >
                {visible ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <small role="alert">{errors.password}</small>}
          </label>

          {isRegister && (
            <label className="auth-field">
              <span>Confirm password</span>
              <div className="password-control">
                <input
                  autoComplete="new-password"
                  name="confirmPassword"
                  onChange={updateValue}
                  type={confirmVisible ? 'text' : 'password'}
                  value={values.confirmPassword}
                />
                <button
                  aria-label={confirmVisible ? 'Hide confirm password' : 'Show confirm password'}
                  onClick={() => setConfirmVisible((current) => !current)}
                  type="button"
                >
                  {confirmVisible ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && <small role="alert">{errors.confirmPassword}</small>}
            </label>
          )}

          {message && <p className="auth-message" role="alert">{message}</p>}
          <button className="button button-primary auth-submit" disabled={submitting} type="submit">
            {submitting ? 'Please wait…' : isRegister ? 'Create Account' : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
          <Link to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Login' : 'Register'}
          </Link>
        </p>
      </section>
    </main>
  )
}
