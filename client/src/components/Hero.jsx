import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'

function Hero({ onJoin }) {
  return (
    <section aria-labelledby="hero-title" className="hero-section" id="home">
      <div className="container hero-layout">
        <div className="hero-copy">
          <span className="eyebrow"><Sparkles size={15} /> A community built on sharing</span>
          <h1 id="hero-title">
            Your Skills Are Someone Else&apos;s <span>Opportunity.</span>
          </h1>
          <p>
            Why pay to learn when you can exchange what you already know? Connect with people who
            want to learn your skills and share theirs with you. Learn together, grow together.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#skills">
              Explore Skills <ArrowRight size={17} />
            </a>
            <button className="button button-secondary" onClick={onJoin} type="button">
              Join Skill Circle
            </button>
          </div>
          <div className="hero-note">
            <span className="note-icon"><ArrowDown size={15} /></span>
            <span>Share what you know. Discover what&apos;s next.</span>
          </div>
        </div>
        <div className="hero-visual">
          <img
            alt="Young adults sharing ideas around a laptop in a bright collaborative space"
            className="hero-photo"
            fetchPriority="high"
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85"
          />
          <div className="photo-caption">
            <span aria-hidden="true" className="caption-dot" />
            <div>
              <strong>Good things grow together</strong>
              <span>Skills shared, possibilities opened</span>
            </div>
          </div>
          <div aria-hidden="true" className="photo-decoration">✳</div>
        </div>
      </div>
    </section>
  )
}

export default Hero
