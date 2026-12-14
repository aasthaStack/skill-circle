import { CircleDashed } from 'lucide-react'

function Brand({ light = false }) {
  return (
    <a
      aria-label="Skill Circle home"
      className={`brand${light ? ' brand-light' : ''}`}
      href="#home"
    >
      <span className="brand-symbol" aria-hidden="true">
        <CircleDashed size={20} strokeWidth={2.2} />
      </span>
      <span>skill<span className="brand-name-accent">circle</span></span>
    </a>
  )
}

export default Brand
