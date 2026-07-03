import { useEffect, useRef } from 'react'

export default function ParticlesCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const parent = canvas.parentElement
    let animationId
    let particles = []

    const resize = () => {
      canvas.width = parent.offsetWidth
      canvas.height = parent.offsetHeight
    }

    const createParticles = () => {
      particles = []
      // High-quality count scaled to width
      const count = Math.floor(canvas.width / 12)
      const goldColors = ['#fbf5b7', '#d4af37', '#aa7c11', '#f5e6a3', '#e6c687']
      
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 4 + 1.5,
          speed: Math.random() * 0.8 + 0.3, // slow luxury drifting
          opacity: Math.random() * 0.6 + 0.25,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() * 1.5 - 0.75) * 0.5,
          sway: Math.random() * 100, // random starting phase for sway
          swaySpeed: Math.random() * 0.01 + 0.005,
          color: goldColors[Math.floor(Math.random() * goldColors.length)],
          type: Math.random() > 0.6 ? 'star' : (Math.random() > 0.4 ? 'sparkle' : 'circle')
        })
      }
    }

    const draw4PointStar = (context, cx, cy, outerRadius, innerRadius) => {
      let rot = (Math.PI / 2) * 3
      let x = cx
      let y = cy
      const step = Math.PI / 4

      context.beginPath()
      context.moveTo(cx, cy - outerRadius)
      for (let i = 0; i < 4; i++) {
        x = cx + Math.cos(rot) * outerRadius
        y = cy + Math.sin(rot) * outerRadius
        context.lineTo(x, y)
        rot += step

        x = cx + Math.cos(rot) * innerRadius
        y = cy + Math.sin(rot) * innerRadius
        context.lineTo(x, y)
        rot += step
      }
      context.lineTo(cx, cy - outerRadius)
      context.closePath()
      context.fill()
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p) => {
        // Drifting physics
        p.y += p.speed
        p.rotation += p.rotSpeed
        p.sway += p.swaySpeed

        // Soft horizontal sway
        const currentX = p.x + Math.sin(p.sway) * 8

        // Loop screen edges
        if (p.y > canvas.height + 10) {
          p.y = -10
          p.x = Math.random() * canvas.width
          p.opacity = Math.random() * 0.6 + 0.25
        }
        if (currentX < -10 || currentX > canvas.width + 10) {
          p.x = Math.random() * canvas.width
        }

        ctx.save()
        ctx.globalAlpha = p.opacity
        ctx.fillStyle = p.color
        
        // Shadow glow for premium look
        ctx.shadowBlur = p.size * 2
        ctx.shadowColor = '#d4af37'

        if (p.type === 'star') {
          // Twinkling stars
          ctx.translate(currentX, p.y)
          ctx.rotate((p.rotation * Math.PI) / 180)
          draw4PointStar(ctx, 0, 0, p.size * 1.5, p.size * 0.4)
        } else if (p.type === 'sparkle') {
          // Diamonds
          ctx.translate(currentX, p.y)
          ctx.rotate((p.rotation * Math.PI) / 180)
          ctx.beginPath()
          ctx.moveTo(0, -p.size)
          ctx.lineTo(p.size * 0.6, 0)
          ctx.lineTo(0, p.size)
          ctx.lineTo(-p.size * 0.6, 0)
          ctx.closePath()
          ctx.fill()
        } else {
          // Circle dust
          ctx.beginPath()
          ctx.arc(currentX, p.y, p.size * 0.6, 0, Math.PI * 2)
          ctx.fill()
        }

        ctx.restore()
      })

      animationId = requestAnimationFrame(draw)
    }

    resize()
    createParticles()
    draw()

    const handleResize = () => {
      resize()
      createParticles()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="particles-canvas" />
}
