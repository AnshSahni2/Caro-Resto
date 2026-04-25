import { Link } from 'react-router-dom'
import logoImg from '../assets/caro resto.jpg'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <Link to="/" className="footer-logo" id="footer-logo-link">
          <img src={logoImg} alt="Caro Resto" className="footer-logo-img" />
        </Link>
        <nav className="footer-nav" aria-label="Footer navigation">
          <Link to="#" className="footer-link" id="footer-locations">Locations</Link>
          <Link to="#" className="footer-link" id="footer-careers">Careers</Link>
          <Link to="#" className="footer-link" id="footer-privacy">Privacy Policy</Link>
          <Link to="#" className="footer-link" id="footer-contact">Contact Us</Link>
        </nav>
        <p className="footer-copy">© 2024 Caro Resto. Cuisine préparée avec amour.</p>
      </div>
    </footer>
  )
}
