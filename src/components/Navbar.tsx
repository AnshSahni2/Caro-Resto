import { Link, NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import logoImg from '../assets/caro resto.jpg'
import './Navbar.css'

const LINKS = [
  { to: '/',             label: 'Home',         id: 'nav-home',         end: true  },
  { to: '/menu',         label: 'Menu',          id: 'nav-menu',         end: false },
  { to: '/our-story',    label: 'Our Story',     id: 'nav-story',        end: false },
  { to: '/reservations', label: 'Reservations',  id: 'nav-reservations', end: false },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <nav className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo" id="logo-link">
          <img src={logoImg} alt="Caro Resto" className="navbar-logo-img" />
        </Link>

        <ul className="navbar-links">
          {LINKS.map(({ to, label, id, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                id={id}
                className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/reservations" className="btn-order-now" id="btn-order-now">
          Order Now
        </Link>
      </div>
    </nav>
  )
}
