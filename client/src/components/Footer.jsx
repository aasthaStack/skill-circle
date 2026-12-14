import { ArrowUpRight } from 'lucide-react'
import Brand from './Brand.jsx'

function Footer({ onContact }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand />
            <p>A place to share what you know, discover what you don&apos;t, and grow together.</p>
          </div>
          <div className="footer-links">
            <h2>Explore</h2>
            <a href="#home">Home</a>
            <a href="#skills">Explore Skills</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#about">About Us</a>
          </div>
          <div className="footer-contact">
            <h2>Have a question?</h2>
            <p>We&apos;re working on bringing the community together.</p>
            <button className="footer-contact-link" onClick={onContact} type="button">
              Contact Us <ArrowUpRight aria-hidden="true" size={15} />
            </button>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Skill Circle. All rights reserved.</span>
          <span>Made for curious minds.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
