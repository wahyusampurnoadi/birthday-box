'use client'
import { useEffect, useRef } from 'react'

type Particle = {
  x: number; y: number; vx: number; vy: number; life: number; color: string; size: number;
}

function rand(min: number, max: number) { return Math.random() * (max - min) + min }
function hsl(h: number, s = 100, l = 50) { return `hsl(${h} ${s}% ${l}%)` }

export default function Fireworks({ running = true }: { running?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const rafRef = useRef<number | null>(null)
  const particlesRef = useRef<Particle[]>([])
  const lastSpawnRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!

    const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight }
    resize(); addEventListener('resize', resize)

    const loop = (t: number) => {
      const particles = particlesRef.current
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (running && t - lastSpawnRef.current > 500) {
        spawnBurst(canvas.width, canvas.height)
        lastSpawnRef.current = t
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i]
        p.life -= 0.02
        if (p.life <= 0) { particles.splice(i, 1); continue }
        p.vy += 0.02
        p.x += p.vx; p.y += p.vy

        ctx.globalCompositeOperation = 'lighter'
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
      }
      rafRef.current = requestAnimationFrame(loop)
    }

    rafRef.current = requestAnimationFrame(loop)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); removeEventListener('resize', resize) }
  }, [running])

  function spawnBurst(w: number, h: number) {
    const particles = particlesRef.current
    const cx = rand(w * 0.15, w * 0.85)
    const cy = rand(h * 0.15, h * 0.5)
    const hue = rand(0, 360)
    const count = 100
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + rand(-0.1, 0.1)
      const speed = rand(2, 6)
      particles.push({
        x: cx, y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: rand(0.6, 1.2),
        color: hsl(hue + rand(-30, 30), 100, rand(45, 65)),
        size: rand(1, 2.5),
      })
    }
  }

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-30" aria-hidden />
}
