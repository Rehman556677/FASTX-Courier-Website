
import React from 'react'

const BLUE = '#123B75'
const SILVER = '#C0C7D1'

export default function App() {
  return (
    <div style={{
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
      background: '#f5f7fa',
      color: '#17243a'
    }}>
      <header style={{
        background: BLUE,
        color: 'white',
        padding: '20px 6%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 15
      }}>
        <div>
          <h1 style={{margin: 0, letterSpacing: 2}}>FASTX</h1>
          <small style={{color: SILVER, letterSpacing: 4}}>COURIER</small>
        </div>

        <nav style={{display: 'flex', gap: 18, flexWrap: 'wrap'}}>
          <a href="#home" style={linkStyle}>Home</a>
          <a href="#services" style={linkStyle}>Services</a>
          <a href="#tracking" style={linkStyle}>Track Parcel</a>
          <a href="#contact" style={linkStyle}>Contact</a>
        </nav>
      </header>

      <main>
        <section id="home" style={{
          padding: '85px 7%',
          background: 'linear-gradient(120deg,#123B75,#071d3d)',
          color: 'white'
        }}>
          <p style={{color: SILVER, letterSpacing: 3}}>
            YOUR TRUSTED DELIVERY PARTNER
          </p>

          <h1 style={{fontSize: 'clamp(36px,6vw,60px)', maxWidth: 700}}>
            Delivering Trust. Connecting Businesses.
          </h1>

          <p style={{fontSize: 18, lineHeight: 1.7, maxWidth: 600}}>
            Professional courier solutions, reliable parcel delivery,
            shipment tracking and COD management.
          </p>

          <a href="#tracking" style={{
            display: 'inline-block',
            background: '#fff',
            color: BLUE,
            padding: '15px 25px',
            borderRadius: 6,
            textDecoration: 'none',
            fontWeight: 'bold'
          }}>
            TRACK YOUR PARCEL
          </a>
        </section>

        <section id="services" style={{padding: '55px 7%'}}>
          <h2 style={{color: BLUE}}>Our Services</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
            gap: 20
          }}>
            {[
              ['Parcel Delivery','Reliable shipment delivery solutions.'],
              ['COD Management','Organized cash-on-delivery management.'],
              ['Shipment Tracking','Track your parcel journey.'],
              ['Business Solutions','Courier support for online businesses.']
            ].map(([title, description]) => (
              <article key={title} style={cardStyle}>
                <h3 style={{color: BLUE}}>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="tracking" style={{
          padding: '45px 7%',
          background: '#e9eef5'
        }}>
          <h2 style={{color: BLUE}}>Track Your Shipment</h2>
          <p>Enter your FASTX tracking number to follow your parcel.</p>
          <p style={{color: '#64748b'}}>
            Tracking service will be connected to Firebase in a later stage.
          </p>
        </section>

        <section id="contact" style={{padding: '45px 7%'}}>
          <h2 style={{color: BLUE}}>Contact FASTX COURIER</h2>
          <p>Reliable courier services for your business.</p>
        </section>
      </main>

      <footer style={{
        background: '#071d3d',
        color: 'white',
        textAlign: 'center',
        padding: 25
      }}>
        © 2026 FASTX COURIER. All Rights Reserved.
      </footer>
    </div>
  )
}

const linkStyle = {
  color: 'white',
  textDecoration: 'none',
  fontWeight: 'bold'
}

const cardStyle = {
  background: 'white',
  padding: 25,
  borderRadius: 10,
  boxShadow: '0 3px 15px rgba(0,0,0,0.06)'
}
