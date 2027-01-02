import { useCallback, useEffect, useRef, useState } from 'react'

type CvViewerProps = {
  src: string
  alt: string
  pdf: string
  downloadName: string
}

const MAX_SCALE = 4

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export function CvViewer({ src, alt, pdf, downloadName }: CvViewerProps) {
  const [open, setOpen] = useState(false)
  const [scale, setScale] = useState(1)
  const [fitScale, setFitScale] = useState(1)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const stageRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLImageElement>(null)
  const scaleRef = useRef(1)
  const fitScaleRef = useRef(1)
  const offsetRef = useRef({ x: 0, y: 0 })
  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const pinch = useRef<{ distance: number; scale: number } | null>(null)
  const drag = useRef<{ x: number; y: number; ox: number; oy: number } | null>(null)
  const lastTap = useRef(0)

  const measureFit = useCallback(() => {
    const stage = stageRef.current
    const image = imageRef.current
    if (!stage || !image || !image.naturalWidth) return 1
    const stageBox = stage.getBoundingClientRect()
    const pageHeight = stageBox.width * (image.naturalHeight / image.naturalWidth)
    const nextFit = window.innerWidth <= 767 ? 1 : Math.min(1, stageBox.height / Math.max(pageHeight, 1))
    fitScaleRef.current = nextFit
    setFitScale(nextFit)
    return nextFit
  }, [])

  const apply = useCallback((nextScale: number, nextOffset: { x: number; y: number }) => {
    const stage = stageRef.current
    const image = imageRef.current
    const minScale = fitScaleRef.current
    const safeScale = clamp(nextScale, minScale, Math.max(MAX_SCALE, minScale))
    let x = nextOffset.x
    let y = nextOffset.y
    if (stage && image) {
      const stageBox = stage.getBoundingClientRect()
      const baseWidth = stageBox.width
      const baseHeight = baseWidth * (image.naturalHeight / Math.max(image.naturalWidth, 1))
      const width = baseWidth * safeScale
      const height = baseHeight * safeScale
      if (width <= stageBox.width) x = (stageBox.width - width) / 2
      else x = clamp(x, stageBox.width - width, 0)
      y = height <= stageBox.height ? (stageBox.height - height) / 2 : clamp(y, stageBox.height - height, 0)
    }
    scaleRef.current = safeScale
    offsetRef.current = { x, y }
    setScale(safeScale)
    setOffset({ x, y })
  }, [])

  const zoomAt = useCallback(
    (nextScale: number, clientX: number, clientY: number) => {
      const stage = stageRef.current
      if (!stage) return
      const box = stage.getBoundingClientRect()
      const px = clientX - box.left
      const py = clientY - box.top
      const current = scaleRef.current
      const safe = clamp(nextScale, fitScaleRef.current, MAX_SCALE)
      const ratio = safe / current
      apply(safe, {
        x: px - (px - offsetRef.current.x) * ratio,
        y: py - (py - offsetRef.current.y) * ratio,
      })
    },
    [apply],
  )

  const fit = useCallback(() => {
    const nextFit = measureFit()
    apply(nextFit, { x: 0, y: 0 })
  }, [apply, measureFit])

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    fit()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === '+' || event.key === '=') {
        const box = stageRef.current?.getBoundingClientRect()
        if (box) zoomAt(scaleRef.current + 0.25, box.left + box.width / 2, box.top + box.height / 2)
      }
      if (event.key === '-' || event.key === '_') {
        const box = stageRef.current?.getBoundingClientRect()
        if (box) zoomAt(scaleRef.current - 0.25, box.left + box.width / 2, box.top + box.height / 2)
      }
      if (event.key === '0') fit()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', fit)
    const stage = stageRef.current
    const onWheel = (event: WheelEvent) => {
      event.preventDefault()
      const factor = event.deltaY < 0 ? 1.08 : 0.92
      zoomAt(scaleRef.current * factor, event.clientX, event.clientY)
    }
    stage?.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', fit)
      stage?.removeEventListener('wheel', onWheel)
    }
  }, [open, fit, zoomAt])

  function pointerDistance() {
    const points = [...pointers.current.values()]
    if (points.length < 2) return 0
    return Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y)
  }

  function pointerCenter() {
    const points = [...pointers.current.values()]
    return {
      x: (points[0].x + points[1].x) / 2,
      y: (points[0].y + points[1].y) / 2,
    }
  }

  return (
    <>
      <button type="button" className="cv-frame" onClick={() => setOpen(true)}>
        <img src={src} alt={alt} />
        <span className="cv-zoom-hint">
          <span className="cv-zoom-plus">+</span>
          Ketuk untuk zoom
        </span>
      </button>

      {open && (
        <div className="cv-modal" role="dialog" aria-modal="true" aria-label="Penampil CV">
          <div className="cv-toolbar">
            <button type="button" onClick={() => {
              const box = stageRef.current?.getBoundingClientRect()
              if (box) zoomAt(scaleRef.current - 0.25, box.left + box.width / 2, box.top + box.height / 2)
            }} aria-label="Perkecil">
              −
            </button>
            <span>{Math.round((scale / Math.max(fitScale, 0.01)) * 100)}%</span>
            <button type="button" onClick={() => {
              const box = stageRef.current?.getBoundingClientRect()
              if (box) zoomAt(scaleRef.current + 0.25, box.left + box.width / 2, box.top + box.height / 2)
            }} aria-label="Perbesar">
              +
            </button>
            <button type="button" onClick={fit}>
              Fit
            </button>
            <a href={pdf} download={downloadName}>
              Unduh
            </a>
            <button type="button" className="cv-close" onClick={() => setOpen(false)} aria-label="Tutup">
              ×
            </button>
          </div>
          <div
            ref={stageRef}
            className="cv-stage"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId)
              pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
              if (pointers.current.size === 2) {
                pinch.current = { distance: pointerDistance(), scale: scaleRef.current }
                drag.current = null
              } else {
                drag.current = {
                  x: event.clientX,
                  y: event.clientY,
                  ox: offsetRef.current.x,
                  oy: offsetRef.current.y,
                }
              }
            }}
            onPointerMove={(event) => {
              if (!pointers.current.has(event.pointerId)) return
              pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
              if (pointers.current.size >= 2 && pinch.current) {
                const distance = pointerDistance()
                if (pinch.current.distance > 0) {
                  const center = pointerCenter()
                  zoomAt(pinch.current.scale * (distance / pinch.current.distance), center.x, center.y)
                }
                return
              }
              if (drag.current) {
                apply(scaleRef.current, {
                  x: drag.current.ox + (event.clientX - drag.current.x),
                  y: drag.current.oy + (event.clientY - drag.current.y),
                })
              }
            }}
            onPointerUp={(event) => {
              pointers.current.delete(event.pointerId)
              if (pointers.current.size < 2) pinch.current = null
              if (pointers.current.size === 0) {
                const moved = drag.current
                  ? Math.hypot(event.clientX - drag.current.x, event.clientY - drag.current.y)
                  : 0
                drag.current = null
                if (moved < 8) {
                  const now = Date.now()
                  if (now - lastTap.current < 280) {
                    if (scaleRef.current > fitScaleRef.current + 0.05) fit()
                    else zoomAt(2.2, event.clientX, event.clientY)
                    lastTap.current = 0
                  } else {
                    lastTap.current = now
                  }
                }
              }
            }}
            onPointerCancel={(event) => {
              pointers.current.delete(event.pointerId)
              pinch.current = null
              drag.current = null
            }}
          >
            <img
              ref={imageRef}
              src={src}
              alt={alt}
              draggable={false}
              style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})` }}
              onLoad={fit}
            />
          </div>
          <p className="cv-modal-note">Cubit atau gulir untuk zoom. Geser untuk melihat bagian lain.</p>
        </div>
      )}
    </>
  )
}
