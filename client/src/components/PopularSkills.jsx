import {
  Camera,
  ChefHat,
  Code2,
  Languages,
  Music2,
  Palette,
} from 'lucide-react'

const skills = [
  {
    name: 'Programming & Technology',
    description: 'Build something brilliant, one line at a time.',
    Icon: Code2,
    tone: 'skill-indigo',
  },
  {
    name: 'Graphic Design',
    description: 'Bring your big ideas to life visually.',
    Icon: Palette,
    tone: 'skill-pink',
  },
  {
    name: 'Photography',
    description: 'Find a fresh perspective through the lens.',
    Icon: Camera,
    tone: 'skill-amber',
  },
  {
    name: 'Music',
    description: 'Explore a new instrument or find your rhythm.',
    Icon: Music2,
    tone: 'skill-blue',
  },
  {
    name: 'Languages',
    description: 'Discover a new way to say hello.',
    Icon: Languages,
    tone: 'skill-green',
  },
  {
    name: 'Cooking',
    description: 'Make something delicious from scratch.',
    Icon: ChefHat,
    tone: 'skill-orange',
  },
]

function PopularSkills() {
  return (
    <section aria-labelledby="skills-title" className="section section-skills" id="skills">
      <div className="container">
        <div className="section-heading skills-heading">
          <span className="eyebrow">Find your next thing</span>
          <h2 id="skills-title">Discover Skills. Unlock Possibilities.</h2>
          <p>Explore different interests and find something new to learn.</p>
        </div>
        <div className="skills-grid">
          {skills.map(({ name, description, Icon, tone }) => (
            <article className="skill-card" key={name}>
              <span className={`skill-icon ${tone}`}><Icon aria-hidden="true" size={22} /></span>
              <div>
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="skills-footnote">A few ideas to get you started — the possibilities are yours to shape.</p>
      </div>
    </section>
  )
}

export default PopularSkills
