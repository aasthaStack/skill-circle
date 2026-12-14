import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import PopularSkills from './components/PopularSkills.jsx'
import WhySkillCircle from './components/WhySkillCircle.jsx'
import CallToAction from './components/CallToAction.jsx'
import Footer from './components/Footer.jsx'

const placeholderCopy = {
  join: {
    title: 'Your next chapter starts soon.',
    message:
      'Skill Circle is getting ready to bring curious learners and generous teachers together. Sign-up will be available in a future update.',
  },
  login: {
    title: 'Member sign-in is coming soon.',
    message:
      'This homepage is a preview of Skill Circle. Member accounts and sign-in are not part of this module.',
  },
  contact: {
    title: 'We would love to hear from you.',
    message:
      'Contact details will be added in a future update. No contact channel is available in this preview yet.',
  },
}

function App() {
  const [dialog, setDialog] = useState(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!dialog) return undefined

    const previouslyFocused = document.activeElement
    const closeButton = dialogRef.current?.querySelector('button')
    closeButton?.focus()

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setDialog(null)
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
  }, [dialog])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar onLogin={() => setDialog('login')} onJoin={() => setDialog('join')} />
      <main id="main-content">
        <Hero onJoin={() => setDialog('join')} />
        <HowItWorks />
        <PopularSkills />
        <WhySkillCircle />
        <CallToAction onJoin={() => setDialog('join')} />
      </main>
      <Footer onContact={() => setDialog('contact')} />
      {dialog && (
        <div
          className="dialog-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialog(null)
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
              onClick={() => setDialog(null)}
              type="button"
            >
              <X aria-hidden="true" size={19} />
            </button>
            <span className="dialog-mark" aria-hidden="true">S</span>
            <h2 id="dialog-title">{placeholderCopy[dialog].title}</h2>
            <p id="dialog-description">{placeholderCopy[dialog].message}</p>
            <button
              className="button button-primary dialog-button"
              onClick={() => setDialog(null)}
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
