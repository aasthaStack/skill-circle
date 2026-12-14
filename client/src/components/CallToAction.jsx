import { ArrowRight, Sparkles } from 'lucide-react'

function CallToAction({ onJoin }) {
  return (
    <section aria-labelledby="cta-title" className="section section-cta">
      <div className="container">
        <div className="cta-panel">
          <span aria-hidden="true" className="cta-sparkle"><Sparkles size={25} /></span>
          <span className="eyebrow">Your next connection is out there</span>
          <h2 id="cta-title">Ready to Exchange Skills<br />and Grow Together?</h2>
          <p>Your next learning opportunity might be just one connection away.</p>
          <button className="button button-primary" onClick={onJoin} type="button">
            Join Skill Circle <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default CallToAction
