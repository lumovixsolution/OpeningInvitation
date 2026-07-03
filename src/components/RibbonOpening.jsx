import { useState } from 'react'

function FiligreeCorner({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 5C20 5 35 15 40 30C45 15 60 5 75 5M5 5C5 20 15 35 30 40C15 45 5 60 5 75" stroke="url(#gold-grad)" strokeWidth="1.5" fill="none" />
      <circle cx="40" cy="40" r="3.5" fill="url(#gold-grad)" opacity="0.8" />
      <defs>
        <linearGradient id="gold-grad" x1="0" y1="0" x2="80" y2="80">
          <stop offset="0%" stopColor="#aa7c11" />
          <stop offset="30%" stopColor="#fbf5b7" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="70%" stopColor="#fdfbf7" />
          <stop offset="100%" stopColor="#8a640f" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function RedRibbonBow({ cut }) {
  return (
    <div className={`red-ribbon-stage ${cut ? 'cut' : ''}`}>
      <div className="red-ribbon-horizontal red-ribbon-left" />
      <div className="red-ribbon-horizontal red-ribbon-right" />
      <div className="red-ribbon-bow">
        <div className="bow-loop bow-loop-left" />
        <div className="bow-loop bow-loop-right" />
        <div className="bow-center-knot" />
        <div className="bow-tail bow-tail-left" />
        <div className="bow-tail bow-tail-right" />
      </div>
      <div className="ribbon-cut-spark" />
    </div>
  )
}

function Scissors({ show }) {
  return (
    <div className={`ribbon-scissors ${show ? 'active' : ''}`}>
      {/* Ornate Gold Scissors */}
      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="url(#scissors-gold)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <line x1="9.8" y1="8.2" x2="21" y2="19.4" />
        <line x1="9.8" y1="15.8" x2="21" y2="4.6" />
        <defs>
          <linearGradient id="scissors-gold" x1="0" y1="0" x2="24" y2="24">
            <stop offset="0%" stopColor="#aa7c11" />
            <stop offset="50%" stopColor="#fbf5b7" />
            <stop offset="100%" stopColor="#d4af37" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

function ConfettiBurst({ show }) {
  if (!show) return null
  
  return (
    <div className="ribbon-confetti-burst">
      {[...Array(35)].map((_, i) => {
        // Explode outward in random directions
        const angle = (i / 35) * Math.PI * 2 + (Math.random() - 0.5) * 0.15
        const distance = 90 + Math.random() * 150
        const dx = `${Math.cos(angle) * distance}px`
        const dy = `${Math.sin(angle) * distance}px`
        const size = `${Math.random() * 8 + 5}px`
        const delay = `${Math.random() * 0.25}s`
        const rot = `${Math.random() * 720}deg`
        const goldColors = ['#fbf5b7', '#d4af37', '#aa7c11', '#f5e6a3', '#ffffff']
        const color = goldColors[Math.floor(Math.random() * goldColors.length)]
        const radius = Math.random() > 0.4 ? '50%' : '2px'

        return (
          <span
            key={i}
            className="confetti-piece"
            style={{
              '--dx': dx,
              '--dy': dy,
              '--size': size,
              '--delay': delay,
              '--rot': rot,
              '--color': color,
              '--radius': radius,
            }}
          />
        )
      })}
      <span className="burst-emoji burst-emoji-1">🎉</span>
      <span className="burst-emoji burst-emoji-2">✨</span>
      <span className="burst-emoji burst-emoji-3">🎊</span>
      <span className="burst-emoji burst-emoji-4">⭐</span>
    </div>
  )
}

export default function RibbonOpening({ onOpen }) {
  const [cut, setCut] = useState(false)
  const [showScissors, setShowScissors] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [opened, setOpened] = useState(false)

  const handleCut = () => {
    if (cut) return
    setCut(true)
    setShowScissors(true)
    setTimeout(() => setShowScissors(false), 900)
    setTimeout(() => setShowConfetti(true), 400)
    setTimeout(() => {
      setOpened(true)
      onOpen()
    }, 2400)
  }

  return (
    <div className={`ribbon-gate ${opened ? 'opened' : ''}`}>
      <FiligreeCorner className="filigree filigree-tl" />
      <FiligreeCorner className="filigree filigree-tr" />
      <FiligreeCorner className="filigree filigree-bl" />
      <FiligreeCorner className="filigree filigree-br" />

      <div className="ribbon-gate-content">
        <div className="gold-deco-row">
          <span>♛</span><span>⚜</span><span>♛</span>
        </div>
        <h1 className="ribbon-gate-title">GRAND OPENING</h1>
        <div className="gold-deco-row gold-deco-row-sm">
          <span>⚜</span><span>♛</span><span>⚜</span>
        </div>
        <p className="ribbon-gate-subtitle font-script">You are Invited</p>
        <p className="ribbon-gate-company">Lumovix Solution</p>
      </div>

      <div
        className="ribbon-tap-area"
        onClick={handleCut}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleCut()}
      >
        <Scissors show={showScissors} />
        <ConfettiBurst show={showConfetti} />
        <RedRibbonBow cut={cut} />
      </div>

      <p className="ribbon-gate-hint">
        {cut ? 'Welcome to the opening...' : 'Tap the ribbon bow to cut & open'}
      </p>
    </div>
  )
}
