import { useLayoutEffect, useRef } from 'react'

export function FitTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const fit = () => {
      const parent = el.parentElement
      if (!parent) return
      const mobile = window.innerWidth <= 767
      const reserved = mobile ? 88 : 0
      const target = Math.max(140, parent.clientWidth - reserved)
      el.style.width = 'max-content'
      el.style.letterSpacing = '-1vw'
      let low = 28
      let high = 560
      for (let i = 0; i < 18; i += 1) {
        const mid = (low + high) / 2
        el.style.fontSize = `${mid}px`
        if (el.getBoundingClientRect().width > target) high = mid
        else low = mid
      }
      el.style.fontSize = `${low}px`
      el.style.width = 'auto'
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(el.parentElement ?? el)
    window.addEventListener('resize', fit)
    document.fonts?.ready.then(fit).catch(() => undefined)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', fit)
    }
  }, [text])

  return (
    <h1 ref={ref} className="hero-title">
      {text}
    </h1>
  )
}
