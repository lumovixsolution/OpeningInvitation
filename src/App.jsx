import { useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Envelope from './components/Envelope'
import ParticlesCanvas from './components/ParticlesCanvas'
import Countdown from './components/Countdown'
import Services from './components/Services'

function CoverSection() {
  return (
    <section className="section" style={{ paddingTop: '50px', paddingBottom: '50px' }}>
      <ParticlesCanvas />
      <div className="animate-fade-in-up">
        <img src="/company-hero.png" alt="Lumovix Solution" className="company-hero-image" />
        <p className="section-subtitle" style={{ marginTop: '12px' }}>You Are Cordially Invited</p>
        <h2 className="font-script" style={{ fontSize: '2.5rem', color: 'var(--color-deep-violet)', fontWeight: 'normal', margin: '12px 0' }}>
          Grand Opening
        </h2>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-medium)', lineHeight: 1.7, maxWidth: '340px', margin: '0 auto' }}>
          Join us as we celebrate the launch of Lumovix Solution — where innovation meets excellence in software development.
        </p>
        <p className="cover-tagline">
          <span>INNOVATE</span> • BUILD • <span>ELEVATE</span>
        </p>
      </div>
    </section>
  )
}

function CountdownSection() {
  return (
    <section className="section">
      <p className="section-subtitle">Mark Your Calendar</p>
      <h2 className="section-title">Counting the Days</h2>
      <Countdown />
    </section>
  )
}

function EventDetailsSection() {
  return (
    <section className="section">
      <p className="section-subtitle">Event Details</p>
      <h2 className="section-title">Opening Day</h2>

      <div className="trifold-container">
        <div className="trifold-panel">
          <p className="trifold-panel-header">Date & Time</p>
          <p style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📅</p>
          <p className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--color-charcoal)', fontWeight: 600 }}>
            5th July 2026
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-medium)', marginTop: '4px' }}>
            Sunday, 10:00 AM
          </p>
        </div>

        <div className="trifold-panel">
          <p className="trifold-panel-header">Ceremony</p>
          <p style={{ fontSize: '1.5rem', marginBottom: '4px' }}>✨</p>
          <p className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--color-charcoal)', fontWeight: 600 }}>
            Ribbon Cutting
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-medium)', marginTop: '4px' }}>
            Official grand opening ceremony
          </p>
        </div>

        <div className="trifold-panel">
          <p className="trifold-panel-header">Highlights</p>
          <p style={{ fontSize: '1.5rem', marginBottom: '4px' }}>🎊</p>
          <p className="font-serif" style={{ fontSize: '1.1rem', color: 'var(--color-charcoal)', fontWeight: 600 }}>
            Networking & Offers
          </p>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-medium)', marginTop: '4px' }}>
            Meet our team & exclusive launch deals
          </p>
        </div>
      </div>
    </section>
  )
}

function CelebrationSection() {
  return (
    <section className="section">
      <p className="section-subtitle">Join the Celebration</p>
      <h2 className="section-title">Be Part of It</h2>
      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-medium)', lineHeight: 1.7, maxWidth: '340px', margin: '0 auto 24px' }}>
        Lumovix Solution is opening its doors to bring you world-class software solutions. We can&apos;t wait to welcome you!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '360px', margin: '0 auto' }}>
        {[
          { icon: '🤝', label: 'Meet the Team', desc: 'Connect with our talented developers' },
          { icon: '💡', label: 'Live Demos', desc: 'See our latest projects in action' },
          { icon: '🎁', label: 'Launch Offers', desc: 'Exclusive deals for early clients' },
        ].map((item) => (
          <div key={item.label} className="card" style={{ marginBottom: 0, textAlign: 'left', display: 'flex', alignItems: 'center', gap: '16px', padding: '18px' }}>
            <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
            <div>
              <p style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-charcoal)' }}>{item.label}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-light)', marginTop: '2px' }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="invitation-footer">
      <p className="brand">LUMOVIX SOLUTION</p>
      <p className="tagline">INNOVATE • BUILD • ELEVATE</p>
      <p className="copyright">© 2026 Lumovix Solution. All rights reserved.</p>
    </footer>
  )
}

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false)
  const [envelopeDone, setEnvelopeDone] = useState(false)

  return (
    <>
      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}
      {loadingDone && !envelopeDone && <Envelope onOpen={() => setEnvelopeDone(true)} />}

      <div
        className="invitation-wrapper"
        style={{
          opacity: envelopeDone ? 1 : 0,
          pointerEvents: envelopeDone ? 'auto' : 'none',
        }}
      >
        <CoverSection />
        <CountdownSection />
        <EventDetailsSection />
        <Services />
        <CelebrationSection />
        <Footer />
      </div>
    </>
  )
}
