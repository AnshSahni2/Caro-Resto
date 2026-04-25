import { Link } from 'react-router-dom'
import logoImg from '../assets/caro resto.jpg'
import './Home.css'

const BURGER    = 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80'
const MILKSHAKE = 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=300&q=80'

export default function Home() {
  return (
    <div className="home">

      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-mist" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-badge">
            <img src={logoImg} alt="Caro Resto" className="hero-logo-img" />
          </div>
          <h1 className="hero-title">Comfort Food, Served With a Smile.</h1>
          <p className="hero-tagline">Déjeuner &middot; Dîner &middot; Souper</p>
          <p className="hero-sub">
            Step back in time to where the coffee is always hot, the jukebox is always playing,
            and every meal feels like coming home.
          </p>
          <Link to="/menu" className="hero-cta" id="hero-view-menu">
            🎬&nbsp; View Menu
          </Link>
        </div>
      </section>

      {/* ─── FEATURED SPECIALS ────────────────────────────────────────────── */}
      <section className="specials-section">
        <div className="container">
          <div className="specials-header">
            <p className="specials-eyebrow">Featured Specials</p>
            <p className="specials-desc">Hand-picked favorites from Mama's kitchen.</p>
          </div>

          <div className="specials-grid">
            {/* Chef's Pick */}
            <div className="scard scard--light" id="card-chefs-pick">
              <div className="scard-img-wrap">
                <img src={BURGER} alt="The All-American Burger" className="scard-img" loading="lazy" />
              </div>
              <div className="scard-body">
                <span className="badge badge-red">Chef's Pick</span>
                <div className="scard-title-row">
                  <h2 className="scard-name">The All-American Burger</h2>
                  <span className="scard-price">$14.99</span>
                </div>
                <p className="scard-desc">
                  Two smashed beef patties, double American cheese, caramelized onions and our
                  secret Mama sauce on a toasted brioche bun. Served with a mountain of crispy fries.
                </p>
              </div>
            </div>

            {/* Today's Special  */}
            <div className="scard scard--dark" id="card-todays-special">
              <p className="today-eyebrow">✕&nbsp;&nbsp;TODAY'S SPECIAL</p>
              <h2 className="today-name">Mama's Meatloaf</h2>
              <p className="today-desc">
                This slice of homestyle comfort is smothered in rich brown gravy. Served with
                buttery mashed potatoes and glazed honey-roasted carrots.
              </p>
              <span className="today-price">$16.50</span>
            </div>
          </div>

          {/* Dessert strip */}
          <div className="dessert-strip" id="dessert-strip">
            <div className="dessert-icon-wrap">
              <img src={MILKSHAKE} alt="Milkshake" className="dessert-shake-img" />
            </div>
            <div className="dessert-info">
              <p className="dessert-title">Don't Forget Dessert</p>
              <p className="dessert-sub">
                Wash it all down with one of our famous hand-spun milkshakes. Made with real
                ice cream and topped with a mountain of whipped cream and a cherry.
              </p>
            </div>
            <Link to="/menu" className="dessert-link" id="dessert-link">See Sweet Treats →</Link>
          </div>
        </div>
      </section>

      {/* ─── PHILOSOPHY ───────────────────────────────────────────────────── */}
      <section className="philosophy-section">
        <div className="container-wide">
          <div className="philosophy-grid">
            <div className="philosophy-visual" id="philosophy-visual">
              <div className="pdc">
                <img src={logoImg} alt="Caro Resto" className="pdc-logo-img" />
                <span className="pdc-hearts">♥ &nbsp; ♥</span>
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80"
                  alt="Diner kitchen"
                  className="pdc-bg-img"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="philosophy-text-col">
              <span className="section-label">Our Philosophy</span>
              <h2 className="philosophy-heading">Real Food, Made With Love.</h2>
              <p className="philosophy-body">
                Chez Caro Resto, nous servons des repas faits maison avec passion depuis des années.
                Nous croyons en des ingrédients de qualité, des recettes authentiques, et un accueil
                chaleureux à chaque visite.
              </p>
              <p className="philosophy-body">
                Pas de raccourcis ici. Juste de la vraie cuisine préparée avec amour — pour le
                déjeuner, le dîner ou le souper. Venez vous installer, et laissez-nous vous régaler.
              </p>
              <Link to="/our-story" className="btn-outline" id="btn-read-our-story">Read Our Story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── INFO BOX ─────────────────────────────────────────────────────── */}
      <section className="info-section">
        <div className="container">
          <div className="info-box">
            <div className="info-col" id="operating-hours">
              <div className="info-col-hdr">
                <span className="info-dot" />
                <h3 className="info-col-title">Operating Hours</h3>
              </div>
              <table className="hours-table">
                <tbody>
                  <tr><td>Mon – Thu</td><td>6:00 AM – 10:00 PM</td></tr>
                  <tr><td>Fri – Sat</td><td>6:00 AM – 12:00 AM</td></tr>
                  <tr><td>Sunday</td><td>7:00 AM – 9:00 PM</td></tr>
                </tbody>
              </table>
            </div>
            <div className="info-divider" />
            <div className="info-col" id="find-us-box">
              <div className="info-col-hdr">
                <span className="info-dot" />
                <h3 className="info-col-title">Find Us</h3>
              </div>
              <address className="info-address">
                123 Retro Route<br />Anytown, ST 12345
              </address>
              <a href="#" className="info-directions" id="home-get-directions">Get Directions →</a>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
