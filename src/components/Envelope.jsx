import { useState } from 'react'

export default function Envelope({ onOpen }) {
  const [flapOpen, setFlapOpen] = useState(false)
  const [cardSlide, setCardSlide] = useState(false)
  const [opened, setOpened] = useState(false)

  const handleOpen = () => {
    if (flapOpen) return
    setFlapOpen(true)
    // Card starts sliding up after the flap is open
    setTimeout(() => setCardSlide(true), 800)
    // Full container hides and moves to the next stage after card has fully slid up
    setTimeout(() => {
      setOpened(true)
      onOpen()
    }, 2800)
  }

  return (
    <div className={`envelope-container ${opened ? 'opened' : ''}`}>
      <div
        className="envelope-wrapper-3d"
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
      >
        {/* Envelope Flap (top folding part) */}
        <div className={`envelope-flap-3d ${flapOpen ? 'open' : ''}`} />

        {/* 3D Wax Seal Monogram */}
        <div className={`wax-seal ${flapOpen ? 'hide' : ''}`}>
          <span className="wax-seal-monogram">LV</span>
          <div className="seal-pulse-ring" />
        </div>

        {/* Invitation Card Inside */}
        <div className={`envelope-card-3d ${cardSlide ? 'slide-up' : ''}`}>
          <div className="envelope-card-border" />
          <div className="envelope-card-inner">
            <span className="envelope-card-label">Save The Date</span>
            <div>
              <h3 className="font-script envelope-card-title">Lumovix Solution</h3>
              <p className="envelope-card-date">5th July 2026</p>
              <p className="envelope-card-event">Grand Opening Ceremony</p>
            </div>
            <div className="envelope-card-footer">
              <span>Tap to slide open</span>
            </div>
          </div>
        </div>

        {/* Envelope Front Layers (creating pockets) */}
        <div className="envelope-front-3d" />
        <div className="envelope-bottom-fold" />
      </div>

      <p className="envelope-hint">Tap the wax seal to open</p>
    </div>
  )
}
