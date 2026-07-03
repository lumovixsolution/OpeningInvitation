import { useState, useRef } from 'react'
import LoadingScreen from './components/LoadingScreen'
import RibbonOpening from './components/RibbonOpening'
import ParticlesCanvas from './components/ParticlesCanvas'
import Countdown from './components/Countdown'
import Services from './components/Services'

function FiligreeCorner({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 5C20 5 35 15 40 30C45 15 60 5 75 5M5 5C5 20 15 35 30 40C15 45 5 60 5 75" stroke="url(#card-gold)" strokeWidth="1.2" fill="none" />
      <circle cx="40" cy="40" r="3" fill="url(#card-gold)" opacity="0.7" />
      <defs>
        <linearGradient id="card-gold" x1="0" y1="0" x2="80" y2="80">
          <stop offset="0%" stopColor="#aa7c11" />
          <stop offset="30%" stopColor="#fbf5b7" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8a640f" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function CoverSection() {
  return (
    <section className="section" style={{ paddingTop: '80px', paddingBottom: '60px' }}>
      <div className="animate-fade-in-up">
        {/* Luxury Gold Monogram header */}
        <div style={{ fontSize: '1.8rem', color: 'var(--color-gold-mid)', marginBottom: '15px' }}>♛</div>
        <img src="/company-hero.png" alt="Lumovix Solution" className="company-hero-image" />
        <p className="section-subtitle" style={{ marginTop: '20px' }}>You Are Cordially Invited</p>
        <h2 className="font-script" style={{ fontSize: '3.6rem', color: 'var(--color-violet-velvet)', fontWeight: 'normal', margin: '10px 0', lineHeight: 1.1 }}>
          Grand Opening
        </h2>
        <p style={{ fontSize: '0.9rem', color: '#4a4235', lineHeight: 1.8, maxWidth: '360px', margin: '15px auto 0', fontWeight: 500 }}>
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
          <p style={{ fontSize: '2rem', marginBottom: '8px' }}>📅</p>
          <p className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--color-violet-velvet)', fontWeight: 700 }}>
            5th July 2026
          </p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '6px', fontWeight: 500 }}>
            Sunday, 10:00 AM
          </p>
        </div>

        <div className="trifold-panel">
          <p className="trifold-panel-header">Ceremony</p>
          <p style={{ fontSize: '2rem', marginBottom: '8px' }}>✨</p>
          <p className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--color-violet-velvet)', fontWeight: 700 }}>
            Ribbon Cutting
          </p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '6px', fontWeight: 500 }}>
            Official grand opening ceremony
          </p>
        </div>

        <div className="trifold-panel">
          <p className="trifold-panel-header">Highlights</p>
          <p style={{ fontSize: '2rem', marginBottom: '8px' }}>🎊</p>
          <p className="font-serif" style={{ fontSize: '1.25rem', color: 'var(--color-violet-velvet)', fontWeight: 700 }}>
            Networking & Offers
          </p>
          <p style={{ fontSize: '0.9rem', color: '#666', marginTop: '6px', fontWeight: 500 }}>
            Meet our team & exclusive launch deals
          </p>
        </div>
      </div>
    </section>
  )
}

function CelebrationSection({ onRsvpClick }) {
  return (
    <section className="section">
      <p className="section-subtitle">Join the Celebration</p>
      <h2 className="section-title">Be Part of It</h2>
      <p style={{ fontSize: '0.9rem', color: '#4a4235', lineHeight: 1.8, maxWidth: '360px', margin: '0 auto 30px', fontWeight: 500 }}>
        Lumovix Solution is opening its doors to bring you world-class software solutions. We can&apos;t wait to welcome you!
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '380px', margin: '0 auto 35px' }}>
        {[
          { icon: '🤝', label: 'Meet the Team', desc: 'Connect with our talented developers' },
          { icon: '💡', label: 'Live Demos', desc: 'See our latest projects in action' },
          { icon: '🎁', label: 'Launch Offers', desc: 'Exclusive deals for early clients' },
        ].map((item) => (
          <div key={item.label} className="card" style={{ marginBottom: 0, textAlign: 'left', display: 'flex', alignItems: 'center', gap: '18px', padding: '20px' }}>
            <span style={{ fontSize: '1.8rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.15))' }}>{item.icon}</span>
            <div>
              <p style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--color-violet-velvet)' }}>{item.label}</p>
              <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '4px', lineHeight: 1.4, fontWeight: 500 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <button className="gold-cta-btn" onClick={onRsvpClick}>
        RSVP Now
      </button>
    </section>
  )
}

function RsvpModal({ isOpen, onClose }) {
  const [name, setName] = useState('')
  const [guests, setGuests] = useState('1')
  const [submitted, setSubmitted] = useState(false)

  if (!isOpen) return null

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    setSubmitted(true)
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      backgroundColor: 'rgba(26, 11, 46, 0.85)',
      backdropFilter: 'blur(8px)',
      zIndex: 4000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      animation: 'fadeInDown 0.4s ease-out'
    }}>
      <div className="card" style={{
        maxWidth: '400px',
        width: '100%',
        position: 'relative',
        padding: '35px 25px',
        border: '2px solid var(--color-gold-mid)',
        background: 'var(--color-card-ivory)',
        textAlign: 'center',
        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
      }}>
        {/* Modal Corner filigrees */}
        <FiligreeCorner className="filigree filigree-tl" style={{ width: '45px', height: '45px', top: '8px', left: '8px' }} />
        <FiligreeCorner className="filigree filigree-tr" style={{ width: '45px', height: '45px', top: '8px', right: '8px' }} />
        
        <button onClick={onClose} style={{
          position: 'absolute',
          top: '15px',
          right: '15px',
          background: 'none',
          border: 'none',
          fontSize: '1.2rem',
          cursor: 'pointer',
          color: '#888',
          zIndex: 100
        }}>✕</button>

        {!submitted ? (
          <form onSubmit={handleSubmit}>
            <h3 className="font-serif-sc" style={{ fontSize: '1.4rem', color: 'var(--color-violet-velvet)', marginBottom: '15px', background: 'var(--gold-text-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Confirm Attendance
            </h3>
            <p style={{ fontSize: '0.8rem', color: '#666', marginBottom: '24px', fontWeight: 500 }}>
              Please let us know if you will be joining us for the Grand Opening.
            </p>

            <div style={{ textAlign: 'left', marginBottom: '18px' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: 'var(--color-gold-dark)', display: 'block', marginBottom: '6px' }}>Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1.5px solid var(--color-gold-mid)',
                  backgroundColor: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  color: 'var(--color-violet-velvet)',
                  fontWeight: 500
                }}
                placeholder="Enter guest name"
              />
            </div>

            <div style={{ textAlign: 'left', marginBottom: '28px' }}>
              <label style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 700, color: 'var(--color-gold-dark)', display: 'block', marginBottom: '6px' }}>Number of Guests</label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px',
                  borderRadius: '8px',
                  border: '1.5px solid var(--color-gold-mid)',
                  backgroundColor: '#fff',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.9rem',
                  outline: 'none',
                  color: 'var(--color-violet-velvet)',
                  fontWeight: 500
                }}
              >
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
              </select>
            </div>

            <button type="submit" className="gold-cta-btn" style={{ width: '100%', margin: 0 }}>
              Submit RSVP
            </button>
          </form>
        ) : (
          <div style={{ padding: '15px 5px' }}>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: '15px' }}>🥂</span>
            <h3 className="font-script" style={{ fontSize: '2.5rem', color: 'var(--color-gold-dark)', margin: '10px 0' }}>
              Thank You!
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-violet-velvet)', fontWeight: 600, marginTop: '10px' }}>
              RSVP confirmed for {name}.
            </p>
            <p style={{ fontSize: '0.8rem', color: '#666', marginTop: '6px', fontWeight: 500 }}>
              We look forward to celebrating this special day with you!
            </p>
            <button className="gold-cta-btn" onClick={onClose} style={{ marginTop: '24px', width: '120px', padding: '10px 0' }}>
              Close
            </button>
          </div>
        )}
      </div>
    </div>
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
  const [ribbonDone, setRibbonDone] = useState(false)
  const [musicPlaying, setMusicPlaying] = useState(false)
  const [rsvpOpen, setRsvpOpen] = useState(false)
  
  const audioRef = useRef(null)

  const handleRibbonCut = () => {
    setRibbonDone(true)
    startMusic()
  }

  const startMusic = () => {
    if (audioRef.current && !musicPlaying) {
      audioRef.current.play()
        .then(() => setMusicPlaying(true))
        .catch(err => console.log("Audio autoplay prevented, waiting for direct user action:", err))
    }
  }

  const toggleMusic = () => {
    if (!audioRef.current) return
    if (musicPlaying) {
      audioRef.current.pause()
      setMusicPlaying(false)
    } else {
      audioRef.current.play()
        .then(() => setMusicPlaying(true))
        .catch(err => console.log(err))
    }
  }

  return (
    <>
      {/* Background Classical Audio */}
      <audio
        ref={audioRef}
        src="https://www.mfiles.co.uk/mp3-downloads/chopin-nocturne-op9-no2.mp3"
        loop
        preload="auto"
      />

      {/* Music floating visual control */}
      {(ribbonDone) && (
        <button
          className={`music-control-btn ${musicPlaying ? 'playing' : ''}`}
          onClick={toggleMusic}
          aria-label="Toggle Background Music"
        >
          {musicPlaying ? '🎵' : '🔇'}
          <div className="music-visualizer">
            <span className="music-bar" />
            <span className="music-bar" />
            <span className="music-bar" />
            <span className="music-bar" />
          </div>
        </button>
      )}

      {/* Multi-Stage App Logic */}
      {!loadingDone && <LoadingScreen onComplete={() => setLoadingDone(true)} />}
      
      {loadingDone && !ribbonDone && (
        <RibbonOpening onOpen={handleRibbonCut} />
      )}

      {/* RSVP Modal Form */}
      <RsvpModal isOpen={rsvpOpen} onClose={() => setRsvpOpen(false)} />

      {/* Main Invitation Scrollable Content */}
      <div
        className="invitation-wrapper"
        style={{
          opacity: ribbonDone ? 1 : 0,
          pointerEvents: ribbonDone ? 'auto' : 'none',
          transform: ribbonDone ? 'scale(1)' : 'scale(0.96)',
          display: ribbonDone ? 'flex' : 'none' // Hide layout when not visible to prevent scrolling issue
        }}
      >
        {/* Floating golden sparkle particles in entire invitation background */}
        <ParticlesCanvas />

        {/* Double Gold Leaf Borders */}
        <div className="invitation-double-border" />
        
        {/* Filigree Corner Scrollworks */}
        <FiligreeCorner className="filigree filigree-tl" />
        <FiligreeCorner className="filigree filigree-tr" />
        <FiligreeCorner className="filigree filigree-bl" />
        <FiligreeCorner className="filigree filigree-br" />

        <CoverSection />
        <CountdownSection />
        <EventDetailsSection />
        <Services />
        <CelebrationSection onRsvpClick={() => setRsvpOpen(true)} />
        <Footer />
      </div>
    </>
  )
}
