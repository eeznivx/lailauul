import { useEffect, useRef, useState } from 'react'
import { siteConfig, type StatItem } from '../data/siteConfig'

function formatStat(value: number, decimals = 0) {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function Counter({ stat }: { stat: StatItem }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
  const decimals = 'decimals' in stat ? stat.decimals ?? 0 : 0
  const suffix = 'suffix' in stat ? stat.suffix ?? '' : ''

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
        setShown(stat.value * eased)
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [stat.value])

  return (
    <div ref={ref} className="stat-value">
      {formatStat(shown, decimals)}
      {suffix}
    </div>
  )
}

export function Stats() {
  return (
    <div className="stats wrap">
      {siteConfig.stats.map((stat) => (
        <div className="stat" key={stat.label}>
          <Counter stat={stat} />
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
