import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { Route, Routes, useNavigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import PopularSkills from './components/PopularSkills.jsx'
import WhySkillCircle from './components/WhySkillCircle.jsx'
import CallToAction from './components/CallToAction.jsx'
import Footer from './components/Footer.jsx'
import { LoginPage, RegisterPage } from './pages/AuthPage.jsx'
import ProfilePage from './pages/ProfilePage.jsx'
import { useAuth } from './context/AuthContext.jsx'

const contactCopy = {
  title: 'We would love to hear from you.',
  message:
    'Contact details will be added in a future update. No contact channel is available in this preview yet.',
}

function HomePage({ onRegister, onLogin, onContact, onLogout }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onLogin={onLogin} onJoin={onRegister} onLogout={onLogout} />
      <main id="main-content">
        <Hero onJoin={onRegister} />
        <HowItWorks />
        <PopularSkills />
        <WhySkillCircle />
        <CallToAction onJoin={onRegister} />
      </main>
      <Footer onContact={onContact} />
    </>
  )
}

function App() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [contactOpen, setContactOpen] = useState(false)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!contactOpen) return undefined

    const previouslyFocused = document.activeElement
    const closeButton = dialogRef.current?.querySelector('button')
    closeButton?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setContactOpen(false)
        return
      }

      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll('button:not([disabled])')
        if (!focusable?.length) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      previouslyFocused?.focus()
    }
  }, [contactOpen])

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onContact={() => setContactOpen(true)}
              onLogin={() => navigate('/login')}
              onRegister={() => navigate('/register')}
              onLogout={handleLogout}
            />
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>

      {contactOpen && (
        <div
          className="dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setContactOpen(false)
          }}
        >
          <section
            aria-labelledby="dialog-title"
            aria-describedby="dialog-description"
            aria-modal="true"
            className="info-dialog"
            ref={dialogRef}
            role="dialog"
          >
            <button
              aria-label="Close dialog"
              className="dialog-close"
              onClick={() => setContactOpen(false)}
              type="button"
            >
              <X aria-hidden="true" size={19} />
            </button>
            <span className="dialog-mark" aria-hidden="true">S</span>
            <h2 id="dialog-title">{contactCopy.title}</h2>
            <p id="dialog-description">{contactCopy.message}</p>
            <button
              className="button button-primary dialog-button"
              onClick={() => setContactOpen(false)}
              type="button"
            >
              Got it
            </button>
          </section>
        </div>
      )}
    </>
  )
}

export default App
