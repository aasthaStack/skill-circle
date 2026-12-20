import { CircleDashed } from 'lucide-react'
import { Link } from 'react-router-dom'

function Brand({ light = false }) {
  return (
    <Link
      aria-label="Skill Circle home"
      className={`brand${light ? ' brand-light' : ''}`}
      to="/"
    >
      <span className="brand-symbol" aria-hidden="true">
        <CircleDashed size={20} strokeWidth={2.2} />
      </span>
      <span>skill<span className="brand-name-accent">circle</span></span>
    </Link>
  )
}

export default Brand
