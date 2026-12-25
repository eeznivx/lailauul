import { useEffect, useRef, useState } from 'react'
import { siteConfig } from '../data/siteConfig'

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let frame = 0
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const duration = 2000
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        const eased = 1 - Math.pow(1 - t, 3)
        setShown(Math.round(value * eased))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <div ref={ref} className="stat-value">
      {shown}
    </div>
  )
}

export function Stats() {
  return (
    <div className="stats wrap">
      {siteConfig.stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <Counter value={stat.value} />
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
