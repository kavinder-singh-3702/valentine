import { useEffect, useRef } from 'react'

const HEART_COUNT = 55

function createHeart(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    size: 8 + Math.random() * 22,
    speed: 0.35 + Math.random() * 0.95,
    drift: (Math.random() - 0.5) * 0.6,
    alpha: 0.2 + Math.random() * 0.6,
    hue: 348 + Math.random() * 16,
    swayOffset: Math.random() * Math.PI * 2
  }
}

function drawHeart(ctx, x, y, size, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(size / 16, size / 16)
  ctx.beginPath()
  ctx.moveTo(0, -6)
  ctx.bezierCurveTo(0, -12, 9, -14, 12, -5)
  ctx.bezierCurveTo(13.5, 0, 8, 5, 0, 12)
  ctx.bezierCurveTo(-8, 5, -13.5, 0, -12, -5)
  ctx.bezierCurveTo(-9, -14, 0, -12, 0, -6)
  ctx.closePath()
  ctx.fillStyle = color
  ctx.fill()
  ctx.restore()
}

export default function HeartCanvasBackdrop() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) {
      return undefined
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = canvas.getContext('2d')
    if (!ctx) {
      return undefined
    }
    let width = window.innerWidth
    let height = window.innerHeight
    let frameId = 0

    const hearts = Array.from({ length: HEART_COUNT }, () => createHeart(width, height))

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    const resetHeart = (heart) => {
      heart.x = Math.random() * width
      heart.y = height + 20 + Math.random() * height * 0.4
      heart.size = 8 + Math.random() * 22
      heart.speed = 0.35 + Math.random() * 0.95
      heart.drift = (Math.random() - 0.5) * 0.6
      heart.alpha = 0.2 + Math.random() * 0.6
      heart.hue = 348 + Math.random() * 16
      heart.swayOffset = Math.random() * Math.PI * 2
    }

    const render = (timestamp) => {
      ctx.clearRect(0, 0, width, height)

      hearts.forEach((heart) => {
        heart.y -= heart.speed
        heart.x += heart.drift

        const sway = Math.sin(timestamp / 1400 + heart.swayOffset) * 7
        const color = `hsla(${heart.hue} 82% 62% / ${heart.alpha})`

        drawHeart(ctx, heart.x + sway, heart.y, heart.size, color)

        if (heart.y < -40 || heart.x < -60 || heart.x > width + 60) {
          resetHeart(heart)
        }
      })

      frameId = window.requestAnimationFrame(render)
    }

    resize()
    window.addEventListener('resize', resize)

    if (!reducedMotion) {
      frameId = window.requestAnimationFrame(render)
    }

    return () => {
      window.removeEventListener('resize', resize)
      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return <canvas ref={canvasRef} className="heart-backdrop" aria-hidden="true" />
}
