"use client"

import { useEffect, useRef } from "react"

type Point = {
  x: number
  y: number
  depth: number
}

export function ParticleWaveDivider() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = canvas?.parentElement
    if (!canvas || !container) return

    const context = canvas.getContext("2d")
    if (!context) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frameId = 0
    let visible = true
    let width = 0
    let height = 0
    let dpr = 1

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      draw(performance.now())
    }

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height)

      const mobile = width < 640
      const columns = mobile ? 38 : Math.min(92, Math.max(64, Math.round(width / 18)))
      const rows = mobile ? 11 : 15
      const phase = reducedMotion.matches ? 0 : time * 0.00018
      const points: Point[][] = []

      for (let row = 0; row < rows; row += 1) {
        const depth = row / (rows - 1)
        const rowPoints: Point[] = []
        const perspectiveWidth = width * (0.38 + depth * 0.7)
        const baseY = height * 0.17 + Math.pow(depth, 1.34) * height * 0.78
        const amplitude = 2.4 + depth * (mobile ? 5 : 7)

        for (let column = 0; column < columns; column += 1) {
          const normalizedX = column / (columns - 1)
          const waveX = normalizedX * Math.PI * 4.2
          const x = width / 2 + (normalizedX - 0.5) * perspectiveWidth
          const primaryWave = Math.sin(waveX + phase * 2.1 + depth * 3.8) * amplitude
          const secondaryWave = Math.cos(waveX * 0.54 - phase * 1.45 + depth * 5.4) * amplitude * 0.42
          const ridge = Math.sin((normalizedX - 0.5) * Math.PI) * depth * 2.2
          rowPoints.push({ x, y: baseY + primaryWave + secondaryWave - ridge, depth })
        }

        points.push(rowPoints)
      }

      context.save()
      context.globalCompositeOperation = "lighter"
      context.lineWidth = 0.55

      points.forEach((rowPoints, rowIndex) => {
        context.beginPath()
        rowPoints.forEach((point, index) => {
          if (index === 0) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        })
        context.strokeStyle = `rgba(74, 158, 255, ${0.035 + rowIndex / rows * 0.1})`
        context.stroke()
      })

      for (let column = 0; column < columns; column += mobile ? 5 : 4) {
        context.beginPath()
        points.forEach((rowPoints, rowIndex) => {
          const point = rowPoints[column]
          if (rowIndex === 0) context.moveTo(point.x, point.y)
          else context.lineTo(point.x, point.y)
        })
        context.strokeStyle = "rgba(0, 212, 255, 0.055)"
        context.stroke()
      }

      points.forEach((rowPoints, rowIndex) => {
        rowPoints.forEach((point, columnIndex) => {
          const highlight = (columnIndex + rowIndex * 3) % (mobile ? 13 : 17) === 0
          const radius = 0.55 + point.depth * 1.05 + (highlight ? 0.45 : 0)
          const alpha = 0.16 + point.depth * 0.55 + (highlight ? 0.18 : 0)
          context.beginPath()
          context.arc(point.x, point.y, radius, 0, Math.PI * 2)
          context.fillStyle = highlight
            ? `rgba(0, 212, 255, ${Math.min(alpha, 0.92)})`
            : `rgba(74, 158, 255, ${alpha})`
          if (highlight) {
            context.shadowColor = "rgba(0, 212, 255, 0.75)"
            context.shadowBlur = 7
          } else {
            context.shadowBlur = 0
          }
          context.fill()
        })
      })

      context.restore()

      const fade = context.createLinearGradient(0, height * 0.54, 0, height)
      fade.addColorStop(0, "rgba(0, 0, 0, 0)")
      fade.addColorStop(1, "rgba(0, 0, 0, 0.82)")
      context.fillStyle = fade
      context.fillRect(0, height * 0.54, width, height * 0.46)
    }

    const animate = (time: number) => {
      draw(time)
      if (visible && !document.hidden && !reducedMotion.matches) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    const start = () => {
      window.cancelAnimationFrame(frameId)
      if (visible && !document.hidden && !reducedMotion.matches) {
        frameId = window.requestAnimationFrame(animate)
      } else {
        draw(performance.now())
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      start()
    }, { rootMargin: "120px" })

    resizeObserver.observe(container)
    intersectionObserver.observe(container)
    reducedMotion.addEventListener("change", start)
    document.addEventListener("visibilitychange", start)
    resize()
    start()

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      reducedMotion.removeEventListener("change", start)
      document.removeEventListener("visibilitychange", start)
    }
  }, [])

  return (
    <div className="particle-wave-divider" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  )
}
