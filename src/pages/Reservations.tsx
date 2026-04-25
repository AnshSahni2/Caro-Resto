import { useState } from 'react'
import './Reservations.css'

interface FormState {
  date: string
  time: string
  partySize: string
  name: string
  phone: string
  email: string
  requests: string
}

export default function Reservations() {
  const [form, setForm] = useState<FormState>({
    date: '', time: '', partySize: '2', name: '', phone: '', email: '', requests: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setForm({ date: '', time: '', partySize: '2', name: '', phone: '', email: '', requests: '' })
  }

  return (
    <div className="res-page">

      {/* ─── HEADER ─────────────────────────────────────────────────────── */}
      <header className="res-header">
        <h1 className="res-title">Grab a Seat</h1>
        <p className="res-sub">
          Whether it's a family Sunday breakfast or a late-night milkshake run, we've got a booth
          waiting for you. Fill out the guest check below to save your spot.
        </p>
      </header>

      <div className="res-layout container-wide">

        {/* ─── GUEST CHECK FORM ───────────────────────────────────────────── */}
        <div className="guest-check-wrap">
          <div className="guest-check-bar" />
          <form className="guest-check" id="reservation-form" onSubmit={handleSubmit}>
            <div className="gc-top">
              <h2 className="gc-title">Guest Check</h2>
              <span className="gc-number">#59204</span>
            </div>
            <hr className="gc-divider" />

            {submitted && (
              <div className="gc-success" role="alert">
                ✓ &nbsp;Reservation confirmed! See you soon.
              </div>
            )}

            <div className="gc-row">
              <div className="gc-field">
                <label className="gc-label" htmlFor="res-date">Date</label>
                <input id="res-date" name="date" type="date" className="gc-input"
                  value={form.date} onChange={handleChange} required />
              </div>
              <div className="gc-field">
                <label className="gc-label" htmlFor="res-time">Time</label>
                <input id="res-time" name="time" type="time" className="gc-input"
                  value={form.time} onChange={handleChange} required />
              </div>
            </div>

            <div className="gc-row">
              <div className="gc-field">
                <label className="gc-label" htmlFor="res-party">Party Size</label>
                <select id="res-party" name="partySize" className="gc-input gc-select"
                  value={form.partySize} onChange={handleChange}>
                  {[1,2,3,4,5,6,7,8,9,10].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'Diner' : 'Diners'}</option>
                  ))}
                </select>
              </div>
              <div className="gc-field">
                <label className="gc-label" htmlFor="res-name">Name for the Order</label>
                <input id="res-name" name="name" type="text" className="gc-input"
                  placeholder="Johnny B. Goode" value={form.name} onChange={handleChange} required />
              </div>
            </div>

            <div className="gc-row">
              <div className="gc-field">
                <label className="gc-label" htmlFor="res-phone">Phone Number</label>
                <input id="res-phone" name="phone" type="tel" className="gc-input"
                  placeholder="(555) 012-3456" value={form.phone} onChange={handleChange} />
              </div>
              <div className="gc-field">
                <label className="gc-label" htmlFor="res-email">Email Address</label>
                <input id="res-email" name="email" type="email" className="gc-input"
                  placeholder="johnny@example.com" value={form.email} onChange={handleChange} />
              </div>
            </div>

            <div className="gc-field gc-field--full">
              <label className="gc-label" htmlFor="res-requests">
                Special Requests / Booth Preference
              </label>
              <textarea id="res-requests" name="requests" className="gc-input gc-textarea"
                placeholder="e.g. Corner booth next to the jukebox..."
                value={form.requests} onChange={handleChange} rows={3} />
            </div>

            <button type="submit" className="gc-submit" id="btn-confirm-reservation">
              🍽&nbsp; Confirm Reservation
            </button>
          </form>
        </div>

        {/* ─── RIGHT COLUMN ───────────────────────────────────────────────── */}
        <div className="res-right-col">

          {/* Find Us */}
          <div className="find-us-card" id="find-us-card">
            <div className="find-us-img-wrap">
              <img
                src="https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=500&q=80"
                alt="Mama's Diner exterior"
                className="find-us-img"
                loading="lazy"
              />
              <span className="find-us-pin" aria-hidden="true">📍</span>
            </div>
            <div className="find-us-body">
              <h3 className="find-us-title">Find Us</h3>
              <address className="find-us-address">
                1952 Nostalgia Avenue<br />Rockville, ST 12345
              </address>
            </div>
          </div>

          {/* Drop a Dime */}
          <div className="dime-card" id="drop-a-dime">
            <h3 className="dime-title">Drop a Dime</h3>
            <hr className="dime-divider" />
            <ul className="dime-list">
              <li className="dime-item">
                <span className="dime-icon-wrap" aria-hidden="true">📞</span>
                <div>
                  <p className="dime-label">Call Ahead</p>
                  <a href="tel:5558675309" className="dime-value" id="contact-phone">(555) 867-5309</a>
                </div>
              </li>
              <li className="dime-item">
                <span className="dime-icon-wrap" aria-hidden="true">✉️</span>
                <div>
                  <p className="dime-label">Write a Letter</p>
                  <a href="mailto:hello@mamasretro.com" className="dime-value" id="contact-email">hello@mamasretro.com</a>
                </div>
              </li>
              <li className="dime-item">
                <span className="dime-icon-wrap" aria-hidden="true">🕐</span>
                <div>
                  <p className="dime-label">Diner Hours</p>
                  <p className="dime-value">Everyday: 6am – Midnight</p>
                </div>
              </li>
            </ul>
            <hr className="dime-divider" />
            <div className="dime-social">
              <button className="dime-social-btn" id="social-instagram" aria-label="Instagram">📸</button>
              <button className="dime-social-btn" id="social-facebook" aria-label="Facebook">👍</button>
              <button className="dime-social-btn" id="social-music"    aria-label="Music">🎵</button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
