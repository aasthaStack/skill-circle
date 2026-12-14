import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import Brand from './Brand.jsx'

function Navbar({ onLogin, onJoin }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav aria-label="Main navigation" className="navbar container">
        <Brand />
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
        <div className={`nav-content${menuOpen ? ' nav-content-open' : ''}`}>
          <div className="nav-links">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#skills" onClick={closeMenu}>Explore Skills</a>
            <a href="#how-it-works" onClick={closeMenu}>How It Works</a>
            <a href="#about" onClick={closeMenu}>About Us</a>
          </div>
          <div className="nav-actions">
            <button className="login-link" onClick={() => { closeMenu(); onLogin() }} type="button">
              Login
            </button>
            <button className="button button-small button-primary" onClick={() => { closeMenu(); onJoin() }} type="button">
              Sign Up <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
