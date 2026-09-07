"use client"

import { useEffect, useRef } from "react"

type Particle = {
  x: number
  y: number
  radius: number
  alpha: number
  speedY: number
  drift: number
  driftPhase: number
  color: string
}

type HeroFloatingParticlesProps = {
  enabled?: boolean
  particleCount?: number
  mobileCountRatio?: number
  colors?: readonly string[]
  minSize?: number
  maxSize?: number
  minSpeed?: number
  maxSpeed?: number
}

const defaultColors = ["#a8d4ff", "#ffffff"] as const

export function HeroFloatingParticles({
  enabled = true,
  particleCount = 84,
  mobileCountRatio = 0.5,
  colors = defaultColors,
  minSize = 1,
  maxSize = 3,
  minSpeed = 3,
  maxSpeed = 8,
}: HeroFloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!enabled) return

    const canvas = canvasRef.current
    const container = canvas?.parentElement
    const context = canvas?.getContext("2d")
    if (!canvas || !container || !context) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let frameId = 0
    let width = 0
    let height = 0
    let visible = true
    let previousTime = 0
    let particles: Particle[] = []

    const randomBetween = (minimum: number, maximum: number) => minimum + Math.random() * (maximum - minimum)

    const createParticle = (fromBottom = false): Particle => ({
      x: Math.random() * width,
      y: fromBottom ? height + randomBetween(2, Math.max(10, height * 0.08)) : Math.random() * height,
      radius: randomBetween(minSize, maxSize),
      alpha: randomBetween(0.1, 0.4),
      speedY: randomBetween(minSpeed, maxSpeed),
      drift: randomBetween(1, 4),
      driftPhase: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)] ?? defaultColors[0],
    })

    const resetParticles = () => {
      const count = width < 640
        ? Math.max(1, Math.round(particleCount * mobileCountRatio))
        : particleCount
      particles = Array.from({ length: count }, () => createParticle())
      canvas.dataset.particleCount = String(count)
    }

    const draw = (time: number, deltaSeconds = 0) => {
      context.clearRect(0, 0, width, height)

      particles.forEach((particle) => {
        if (deltaSeconds > 0) {
          particle.y -= particle.speedY * deltaSeconds
          particle.x += Math.sin(time * 0.00025 + particle.driftPhase) * particle.drift * deltaSeconds

          if (particle.y < -particle.radius) Object.assign(particle, createParticle(true))
          if (particle.x < -particle.radius) particle.x = width + particle.radius
          if (particle.x > width + particle.radius) particle.x = -particle.radius
        }

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.globalAlpha = particle.alpha
        context.fillStyle = particle.color
        context.fill()
      })

      context.globalAlpha = 1
    }

    const resize = () => {
      const rect = container.getBoundingClientRect()
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(dpr, 0, 0, dpr, 0, 0)
      resetParticles()
      draw(performance.now())
    }

    const animate = (time: number) => {
      const deltaSeconds = previousTime === 0 ? 0 : Math.min((time - previousTime) / 1000, 0.05)
      previousTime = time
      draw(time, deltaSeconds)
      frameId = window.requestAnimationFrame(animate)
    }

    const stop = () => {
      window.cancelAnimationFrame(frameId)
      frameId = 0
      previousTime = 0
    }

    const updateAnimation = () => {
      stop()
      if (visible && !document.hidden && !reducedMotion.matches) {
        frameId = window.requestAnimationFrame(animate)
      } else {
        draw(performance.now())
      }
    }

    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      updateAnimation()
    }, { rootMargin: "80px" })

    const handleResize = () => {
      resize()
      updateAnimation()
    }

    window.addEventListener("resize", handleResize)
    document.addEventListener("visibilitychange", updateAnimation)
    reducedMotion.addEventListener("change", updateAnimation)
    intersectionObserver.observe(container)
    resize()
    updateAnimation()

    return () => {
      stop()
      window.removeEventListener("resize", handleResize)
      document.removeEventListener("visibilitychange", updateAnimation)
      reducedMotion.removeEventListener("change", updateAnimation)
      intersectionObserver.disconnect()
    }
  }, [colors, enabled, maxSize, maxSpeed, minSize, minSpeed, mobileCountRatio, particleCount])

  if (!enabled) return null

  return <canvas ref={canvasRef} className="home-hero-particles" aria-hidden="true" />
}
