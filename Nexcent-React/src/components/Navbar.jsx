import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'

const links = ['Home', 'Features', 'Community', 'Blog', 'Pricing']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar-wrap">
      <nav className="navbar container">
        <a className="brand" href="#home" aria-label="Nexcent home">
          <span className="brand-mark"><i /><i /><i /></span>
          <span>Nexcent</span>
        </a>
        <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links ${open ? 'nav-open' : ''}`}>
          {links.map(link => <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)}>{link}</a>)}
          <a className="nav-cta" href="#register">Register Now <ArrowUpRight size={15} /></a>
        </div>
      </nav>
    </header>
  )
}
