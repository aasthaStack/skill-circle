import { Handshake, Search, Sparkles } from 'lucide-react'

const steps = [
  {
    number: '01',
    title: 'Share Your Skills',
    description: 'Tell the community what you already know and what you are willing to teach.',
    Icon: Sparkles,
    tone: 'lavender',
  },
  {
    number: '02',
    title: 'Discover Your Match',
    description: 'Find people who have the skills you want to learn and are interested in learning yours.',
    Icon: Search,
    tone: 'blue',
  },
  {
    number: '03',
    title: 'Exchange and Grow',
    description: 'Connect, share knowledge and grow together through meaningful skill exchanges.',
    Icon: Handshake,
    tone: 'peach',
  },
]

function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="section section-how" id="how-it-works">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">A little give, a lot of growth</span>
          <h2 id="how-title">Learning Is Better When It&apos;s Shared.</h2>
          <p>Three simple steps to turn your skills into opportunities.</p>
        </div>
        <div className="steps-grid">
          {steps.map(({ number, title, description, Icon, tone }) => (
            <article className="step-card" key={number}>
              <div className="step-card-top">
                <span className={`icon-tile ${tone}`}><Icon aria-hidden="true" size={23} /></span>
                <span className="step-number">{number}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
