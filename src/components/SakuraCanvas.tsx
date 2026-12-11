'use client'

import { useEffect, useRef } from 'react'

interface Petal {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  angle: number
  spin: number
  swayPhase: number
  swaySpeed: number
  opacity: number
  color: string
  burst?: boolean
}

const PETAL_COLORS = [
  'rgba(223, 165, 172, 0.62)',
  'rgba(235, 197, 201, 0.70)',
  'rgba(212, 146, 155, 0.54)',
]

export default function SakuraCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId = 0
    let width = 0
    let height = 0
    const mouse = { x: -9999, y: -9999, active: false }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()

    const baseCount = width < 640 ? 10 : 18
    const createPetal = (startRandomY = false): Petal => ({
      x: Math.random() * width,
      y: startRandomY ? Math.random() * height : -20 - Math.random() * 60,
      vx: -0.22 - Math.random() * 0.4,
      vy: 0.42 + Math.random() * 0.55,
      size: 4.5 + Math.random() * 5,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.014 + Math.random() * 0.018,
      opacity: 0.4 + Math.random() * 0.42,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    })

    const petals: Petal[] = Array.from({ length: baseCount }, () => createPetal(true))

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.active = true
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    // Subtle sakura petal burst on click anywhere on the paper
    const handleClick = (e: MouseEvent) => {
      const burstCount = 7
      for (let i = 0; i < burstCount; i++) {
        if (petals.length >= baseCount + 28) break
        const theta = (Math.PI * 2 * i) / burstCount + Math.random() * 0.5
        const speed = 0.8 + Math.random() * 1.4
        petals.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(theta) * speed,
          vy: Math.sin(theta) * speed * 0.6 + 0.4,
          size: 4 + Math.random() * 4.5,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.06,
          swayPhase: Math.random() * Math.PI * 2,
          swaySpeed: 0.02 + Math.random() * 0.02,
          opacity: 0.78,
          color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
          burst: true,
        })
      }
    }

    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('click', handleClick, { passive: true })

    const drawPetal = (p: Petal) => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.angle)
      ctx.globalAlpha = p.opacity

      const s = p.size
      ctx.beginPath()
      ctx.moveTo(0, -s)
      ctx.bezierCurveTo(s * 0.85, -s * 0.6, s * 0.9, s * 0.45, 0, s * 0.9)
      ctx.bezierCurveTo(-s * 0.9, s * 0.45, -s * 0.85, -s * 0.6, 0, -s)
      ctx.fillStyle = p.color
      ctx.fill()

      ctx.strokeStyle = 'rgba(20, 20, 19, 0.14)'
      ctx.lineWidth = 0.6
      ctx.stroke()

      ctx.restore()
    }

    const tick = () => {
      ctx.clearRect(0, 0, width, height)

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i]
        p.swayPhase += p.swaySpeed
        p.x += p.vx + Math.sin(p.swayPhase) * 0.34
        p.y += p.vy
        p.angle += p.spin

        if (p.burst) {
          p.vx *= 0.985
          p.vy = Math.min(p.vy + 0.012, 1.1)
          p.opacity -= 0.0055
          if (p.opacity <= 0.02) {
            petals.splice(i, 1)
            continue
          }
        }

        if (mouse.active) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const radius = 120
          if (Math.abs(dx) < radius && Math.abs(dy) < radius) {
            const dist = Math.hypot(dx, dy)
            if (dist > 0 && dist < radius) {
              const force = (1 - dist / radius) * 1.35
              p.x += (dx / dist) * force
              p.y += (dy / dist) * force * 0.5
            }
          }
        }

        if (!p.burst && (p.y > height + 24 || p.x < -30 || p.x > width + 30)) {
          petals[i] = createPetal(false)
          if (Math.random() > 0.45) {
            petals[i].x = width * (0.2 + Math.random() * 0.9)
          }
        }

        drawPetal(petals[i])
      }

      if (!document.hidden) {
        animationId = requestAnimationFrame(tick)
      }
    }

    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationId)
      } else {
        cancelAnimationFrame(animationId)
        animationId = requestAnimationFrame(tick)
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    animationId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(animationId)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('click', handleClick)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30"
    />
  )
}
