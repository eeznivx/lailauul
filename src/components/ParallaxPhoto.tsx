import { useEffect, useRef } from 'react'

export function ParallaxPhoto({ src, alt, label }: { src: string; alt: string; label: string }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const image = imageRef.current
    if (!frame || !image) return

    const update = () => {
      const mobile = window.innerWidth <= 767
      const frameH = mobile ? 350 : 390
      const imageH = mobile ? 597 : 645
      const maxShift = imageH - frameH
      const top = frame.getBoundingClientRect().top
      const raw = mobile ? -90 - 0.45 * top : -127.6 - 0.5 * top
      const shift = Math.max(-maxShift, Math.min(0, raw))
      image.style.transform = `translate3d(0, ${shift}px, 0)`
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="service-photo" ref={frameRef}>
      <img ref={imageRef} src={src} alt={alt} />
      <span>{label}</span>
    </div>
  )
}
