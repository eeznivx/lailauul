function pageItems(current: number, pages: number) {
  if (pages <= 2) return Array.from({ length: pages }, (_, i) => i + 1)
  const items: Array<number | 'gap'> = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(pages - 1, current + 1)
  if (start > 2) items.push('gap')
  for (let page = start; page <= end; page += 1) items.push(page)
  if (end < pages - 1) items.push('gap')
  if (pages > 1) items.push(pages)
  return items
}

export function Pager({
  current,
  pages,
  onChange,
}: {
  current: number
  pages: number
  onChange: (page: number) => void
}) {
  if (pages <= 1) return null
  return (
    <div className="pager">
      {pageItems(current, pages).map((item, index) =>
        item === 'gap' ? (
          <span className="pager-gap" key={`gap-${index}`}>
            …
          </span>
        ) : (
          <button key={item} className={current === item ? 'on' : ''} onClick={() => onChange(item)}>
            {item}
          </button>
        ),
      )}
      {current < pages && (
        <button className="pager-next" onClick={() => onChange(current + 1)} aria-label="Next page">
          »
        </button>
      )}
    </div>
  )
}
