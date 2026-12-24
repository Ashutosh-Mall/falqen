import { useEffect, useRef } from 'react'

const nodes = [
  { x: 0.5, y: 0.5, radius: 25, color: '--color-accent' },
  { x: 0.2, y: 0.23, radius: 12, color: '--color-green' },
  { x: 0.79, y: 0.2, radius: 11, color: '--color-peach' },
  { x: 0.82, y: 0.77, radius: 14, color: '--color-accent' },
  { x: 0.22, y: 0.78, radius: 11, color: '--color-green' },
  { x: 0.51, y: 0.13, radius: 8, color: '--color-peach' },
  { x: 0.51, y: 0.88, radius: 9, color: '--color-muted' },
]

const connections = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 5],
  [2, 5],
  [3, 6],
  [4, 6],
  [1, 4],
  [2, 3],
]

function CodeMapCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    const container = canvas?.parentElement

    if (!canvas || !context || !container) {
      return undefined
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const theme = getComputedStyle(document.documentElement)
    const colors = {
      accent: theme.getPropertyValue('--color-accent').trim(),
      green: theme.getPropertyValue('--color-green').trim(),
      peach: theme.getPropertyValue('--color-peach').trim(),
      muted: theme.getPropertyValue('--color-muted').trim(),
      line: theme.getPropertyValue('--color-line-strong').trim(),
      surface: theme.getPropertyValue('--color-surface').trim(),
    }

    let width = 0
    let height = 0
    let frameId = 0
    let lastTimestamp = 0

    function resizeCanvas() {
      const bounds = container.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      width = bounds.width
      height = bounds.height
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      drawFrame(lastTimestamp)
    }

    function drawFrame(timestamp) {
      lastTimestamp = timestamp
      context.clearRect(0, 0, width, height)

      const points = nodes.map((node) => ({
        ...node,
        x: node.x * width,
        y: node.y * height,
      }))

      context.lineWidth = 1
      context.strokeStyle = colors.line
      context.globalAlpha = 0.58

      connections.forEach(([from, to], index) => {
        const start = points[from]
        const end = points[to]
        const bend = index % 2 === 0 ? 20 : -20

        context.beginPath()
        context.moveTo(start.x, start.y)
        context.quadraticCurveTo(
          (start.x + end.x) / 2 + bend,
          (start.y + end.y) / 2 - bend,
          end.x,
          end.y,
        )
        context.stroke()
      })

      context.globalAlpha = 0.28
      context.setLineDash([2, 8])
      context.beginPath()
      context.arc(width / 2, height / 2, Math.min(width, height) * 0.34, 0, Math.PI * 2)
      context.stroke()
      context.setLineDash([])

      const pulse = 38 + Math.sin(timestamp / 900) * 5
      context.globalAlpha = 0.32
      context.strokeStyle = colors.accent
      context.lineWidth = 1.5
      context.beginPath()
      context.arc(width / 2, height / 2, pulse, 0, Math.PI * 2)
      context.stroke()

      points.forEach((point, index) => {
        const color = colors[point.color.replace('--color-', '')]

        context.globalAlpha = index === 0 ? 0.16 : 0.1
        context.fillStyle = color
        context.beginPath()
        context.arc(point.x, point.y, point.radius * 2.2, 0, Math.PI * 2)
        context.fill()

        context.globalAlpha = 1
        context.fillStyle = colors.surface
        context.strokeStyle = color
        context.lineWidth = index === 0 ? 2 : 1.5
        context.beginPath()
        context.arc(point.x, point.y, point.radius, 0, Math.PI * 2)
        context.fill()
        context.stroke()

        context.fillStyle = color
        context.beginPath()
        context.arc(point.x, point.y, index === 0 ? 5 : 3, 0, Math.PI * 2)
        context.fill()
      })

    }

    function animate(timestamp) {
      drawFrame(timestamp)
      frameId = window.requestAnimationFrame(animate)
    }

    const observer = new ResizeObserver(resizeCanvas)
    observer.observe(container)
    resizeCanvas()
    if (prefersReducedMotion) {
      drawFrame(0)
    } else {
      frameId = window.requestAnimationFrame(animate)
    }

    return () => {
      observer.disconnect()
      window.cancelAnimationFrame(frameId)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-hidden="true" />
}

export default CodeMapCanvas
