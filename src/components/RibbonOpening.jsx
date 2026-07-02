import { useState } from 'react'

function FiligreeCorner({ className }) {
  return (
    <svg className={className} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M5 5C20 5 35 15 40 30C45 15 60 5 75 5M5 5C5 20 15 35 30 40C15 45 5 60 5 75" stroke="url(#gold)" strokeWidth="1.2" fill="none" />
      <circle cx="40" cy="40" r="3" fill="url(#gold)" opacity="0.6" />
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="80" y2="80">
          <stop offset="0%" stopColor="#d4af37" />
          <stop offset="50%" stopColor="#f5e6a3" />
          <stop offset="100%" stopColor="#b8860b" />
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
      <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#c5a059" strokeWidth="1.5">
        <circle cx="6" cy="6" r="3" fill="#f5e6a3" />
        <circle cx="6" cy="18" r="3" fill="#f5e6a3" />
        <path d="M8.5 8.5L20 20M8.5 15.5L20 4" strokeLinecap="round" />
      </svg>
    </div>
  )
}

function ConfettiBurst({ show }) {
  if (!show) return null
  return (
    <div className="ribbon-confetti-burst">
      {[...Array(20)].map((_, i) => (
        <span key={i} className={`confetti-piece confetti-${i + 1}`} />
      ))}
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
    setTimeout(() => setShowScissors(false), 700)
    setTimeout(() => setShowConfetti(true), 400)
    setTimeout(() => {
      setOpened(true)
      onOpen()
    }, 2200)
  }

  return (
    <div className={`ribbon-gate ${opened ? 'opened' : ''}`}>
      <FiligreeCorner className="filigree filigree-tl" />
      <FiligreeCorner className="filigree filigree-tr" />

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
        {cut ? 'Opening invitation...' : 'Tap the ribbon to open'}
      </p>
    </div>
  )
}
