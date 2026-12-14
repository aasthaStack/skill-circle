import { BookOpen, HeartHandshake, Lightbulb, UsersRound } from 'lucide-react'

const benefits = [
  {
    title: 'Learn Without Paying',
    description: 'Exchange knowledge instead of spending money.',
    Icon: BookOpen,
  },
  {
    title: 'Share Your Expertise',
    description: 'Your existing skills can help someone achieve their goals.',
    Icon: Lightbulb,
  },
  {
    title: 'Build Meaningful Connections',
    description: 'Connect with people who share your interests.',
    Icon: UsersRound,
  },
  {
    title: 'Grow Together',
    description: 'Improve your abilities through mutual learning.',
    Icon: HeartHandshake,
  },
]

function WhySkillCircle() {
  return (
    <section aria-labelledby="about-title" className="section section-about" id="about">
      <div className="container about-layout">
        <div className="about-copy">
          <span className="eyebrow eyebrow-light">The best things are shared</span>
          <h2 id="about-title">More Than Learning.<br /><span>It&apos;s Sharing.</span></h2>
          <p>
            Skill Circle makes learning accessible by turning knowledge into an opportunity for
            everyone.
          </p>
          <div aria-hidden="true" className="about-orbit">
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
            <span className="orbit-center">S</span>
            <span className="orbit-node node-one">✳</span>
            <span className="orbit-node node-two">+</span>
          </div>
        </div>
        <div className="benefits-grid">
          {benefits.map(({ title, description, Icon }) => (
            <article className="benefit-item" key={title}>
              <span className="benefit-icon"><Icon aria-hidden="true" size={20} /></span>
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhySkillCircle
