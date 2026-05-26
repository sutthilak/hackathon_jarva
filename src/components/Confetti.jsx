import { useEffect } from 'react'

export default function Confetti() {
  useEffect(() => {
    const canvas = document.createElement('canvas')
    canvas.id = 'confetti-canvas'
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight
    canvas.style.position = 'fixed'
    canvas.style.top = '0'
    canvas.style.left = '0'
    canvas.style.pointerEvents = 'none'
    canvas.style.zIndex = '9999'
    document.body.appendChild(canvas)

    const ctx = canvas.getContext('2d')
    const particles = []

    for (let i = 0; i < 100; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -10,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 2,
        life: 1
      })
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (let p of particles) {
        p.y += p.vy
        p.vx *= 0.99
        p.life -= 0.01

        ctx.globalAlpha = p.life
        ctx.fillStyle = ['#0ea5a5', '#f97316', '#a855a8'][Math.floor(Math.random() * 3)]
        ctx.fillRect(p.x, p.y, 8, 8)
      }

      if (particles.some(p => p.life > 0)) {
        requestAnimationFrame(animate)
      } else {
        canvas.remove()
      }
    }

    animate()
  }, [])

  return null
}
