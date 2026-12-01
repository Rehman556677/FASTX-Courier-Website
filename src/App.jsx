
import React, { useState } from 'react'
import Auth from './Auth'

const BLUE = '#123B75'
const SILVER = '#C0C7D1'

export default function App() {
  const [tracking, setTracking] = useState('')
  const [menu, setMenu] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)

  const services = [
    ['01', 'Express Delivery', 'Fast and reliable parcel delivery solutions.'],
    ['02', 'COD Management', 'Organized cash collection and settlement services.'],
    ['03', 'Shipment Tracking', 'Stay informed about your shipment journey.'],
    ['04', 'Business Logistics', 'Courier solutions for growing online businesses.']
  ]

  return (
    <div className="website">

      <div className="topbar">
        PROFESSIONAL COURIER & LOGISTICS SOLUTIONS
        <span>PAKISTAN</span>
      </div>

      <header className="navbar">
        <a href="#home" className="brand">
          <strong>FAST<span>X</span></strong>
          <small>COURIER</small>
        </a>

        <button className="menu-toggle"
          onClick={() => setMenu(!menu)}>
          {menu ? '✕' : '☰'}
        </button>

        <nav className={menu ? 'nav-links open' : 'nav-links'}>
          <a href="#home" onClick={() => setMenu(false)}>Home</a>
          <a href="#about" onClick={() => setMenu(false)}>About</a>
          <a href="#services" onClick={() => setMenu(false)}>Services</a>
          <a href="#tracking" onClick={() => setMenu(false)}>Tracking</a>
          <a href="#contact" onClick={() => setMenu(false)}>Contact</a>
          <button className="login-link"
            onClick={() => {
              setMenu(false)
              setAuthOpen(true)
            }}>
            Customer Login
          </button>
        </nav>
      </header>

      <main>

        <section id="home" className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              YOUR TRUSTED DELIVERY PARTNER
            </span>

            <h1>
              Delivering Trust.<br />
              <span>Connecting Businesses.</span>
            </h1>

            <p>
              Smart courier and logistics solutions designed
              to move your business forward. Reliable delivery,
              transparent tracking and professional COD management.
            </p>

            <div className="hero-buttons">
              <a href="#tracking" className="primary-btn">
                TRACK SHIPMENT →
              </a>
              <a href="#services" className="secondary-btn">
                EXPLORE SERVICES
              </a>
            </div>

            <div className="hero-note">
              PROFESSIONAL COURIER SERVICES IN PAKISTAN
            </div>
          </div>

          <div className="hero-visual">
            <div className="delivery-card">
              <div className="package-icon">📦</div>
              <span>FASTX COURIER</span>
              <h2>Every Parcel Matters.</h2>
              <p>Reliable logistics. Better business.</p>
              <div className="card-line"></div>
              <small>DELIVERING WITH CONFIDENCE</small>
            </div>
            <div className="visual-label">FAST • SECURE • RELIABLE</div>
          </div>
        </section>

        <section className="trust-strip">
          <div>
            <strong>RELIABLE</strong>
            <span>Delivery Solutions</span>
          </div>
          <div>
            <strong>TRANSPARENT</strong>
            <span>Shipment Updates</span>
          </div>
          <div>
            <strong>BUSINESS READY</strong>
            <span>COD Management</span>
          </div>
        </section>

        <section id="tracking" className="tracking-section">
          <div>
            <span className="eyebrow">SHIPMENT INFORMATION</span>
            <h2>Track Your Shipment</h2>
            <p>Enter your FASTX tracking number to get started.</p>
          </div>

          <form className="tracking-form"
            onSubmit={(e) => {
              e.preventDefault()
              if (tracking.trim()) {
                alert('Live tracking will be connected after the tracking system and courier integrations are configured.')
              }
            }}>
            <input
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              placeholder="Enter tracking number"
              aria-label="Tracking number"
              required
            />
            <button type="submit">TRACK PARCEL →</button>
          </form>
        </section>

        <section id="about" className="about-section">
          <div className="section-heading">
            <span className="eyebrow">WHO WE ARE</span>
            <h2>Moving Your Business Forward</h2>
            <p>
              FASTX COURIER aims to make parcel delivery and
              business logistics simpler, smarter and more
              dependable for customers and online sellers.
            </p>
          </div>

          <div className="about-highlight">
            <strong>FASTX</strong>
            <span>YOUR BUSINESS. OUR COMMITMENT.</span>
          </div>
        </section>

        <section id="services" className="services-section">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE OFFER</span>
            <h2>Our Courier Services</h2>
            <p>Integrated solutions for your delivery requirements.</p>
          </div>

          <div className="service-grid">
            {services.map(([number, title, description]) => (
              <article className="service-card" key={number}>
                <span className="service-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <a href="#contact">LEARN MORE →</a>
              </article>
            ))}
          </div>
        </section>

        <section className="business-section">
          <span className="eyebrow">BUILT FOR YOUR BUSINESS</span>
          <h2>More Than Just Parcel Delivery.</h2>
          <p>
            A professional platform for shipment bookings,
            courier management, customer services and COD operations.
          </p>
          <button className="primary-btn"
            onClick={() => setAuthOpen(true)}>
            CUSTOMER PORTAL →
          </button>
        </section>

        <section id="login" className="portal-section">
          <div>
            <span className="eyebrow">FASTX ONLINE SERVICES</span>
            <h2>Manage Your Deliveries Online</h2>
            <p>
              Customer registration, parcel bookings,
              tracking, COD records and account management.
            </p>
          </div>

          <div className="portal-buttons">
            <button onClick={() => setAuthOpen(true)}>
              CUSTOMER LOGIN
            </button>
            <button onClick={() => setAuthOpen(true)}>
              REGISTER NOW
            </button>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's Move Your Business Forward.</h2>
          <p>Contact FASTX COURIER for professional delivery solutions.</p>
        </section>

      </main>

      <footer className="footer">
        <div className="footer-brand">
          <strong>FAST<span>X</span></strong>
          <small>COURIER</small>
          <p>Delivering Trust. Connecting Businesses.</p>
        </div>

        <div>
          <strong>QUICK LINKS</strong>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#tracking">Track Parcel</a>
        </div>

        <div>
          <strong>ONLINE SERVICES</strong>
          <a href="#login">Customer Login</a>
          <a href="#login">Registration</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="copyright">
          © 2026 FASTX COURIER. ALL RIGHTS RESERVED.
        </div>
      </footer>

      {authOpen && (
        <Auth onClose={() => setAuthOpen(false)} />
      )}

    </div>
  )
}
