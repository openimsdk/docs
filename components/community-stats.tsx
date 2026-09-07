"use client"

import { useEffect, useRef, useState } from "react"

type CommunityStat = {
  label: string
  value: number
}

function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value)
}

export function CommunityStats({ stats }: { stats: readonly CommunityStat[] }) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setProgress(1)
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()

      const startedAt = performance.now()
      const duration = 1100
      const tick = (now: number) => {
        const elapsed = Math.min((now - startedAt) / duration, 1)
        setProgress(1 - Math.pow(1 - elapsed, 3))
        if (elapsed < 1) frameRef.current = requestAnimationFrame(tick)
      }
      frameRef.current = requestAnimationFrame(tick)
    }, { threshold: 0.35 })

    observer.observe(section)
    return () => {
      observer.disconnect()
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    }
  }, [])

  return (
    <div ref={sectionRef} className="community-stats" aria-label="OpenIM GitHub 数据">
      {stats.map((stat, index) => (
        <div key={stat.label} className="community-stat">
          <strong className={`community-stat__value community-stat__value--${index + 1}`} aria-hidden="true">
            {formatCompactNumber(Math.round(stat.value * progress))}+
          </strong>
          <span className="sr-only">{stat.value.toLocaleString("zh-CN")}+</span>
          <span className="community-stat__label">{stat.label}</span>
        </div>
      ))}
    </div>
  )
}
