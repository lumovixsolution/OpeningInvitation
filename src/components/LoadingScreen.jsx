import { useState, useEffect } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setHidden(true)
            setTimeout(onComplete, 1000) // Slightly longer cinematic transition
          }, 400)
          return 100
        }
        return prev + 2.5 // steady progression
      })
    }, 35)
    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className={`loading-screen ${hidden ? 'hidden' : ''}`}>
      <div className="loading-logo-container">
        <div className="loading-logo-ring" />
        <div className="loading-logo-ring-inner" />
        <div className="loading-monogram">LV</div>
      </div>
      
      <div className="loading-bar-wrapper">
        <div className="loading-bar-progress" style={{ width: `${progress}%` }} />
      </div>
      
      <p className="loading-text">Loading Invitation</p>
    </div>
  )
}
