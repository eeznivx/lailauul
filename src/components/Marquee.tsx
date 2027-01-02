import { siteConfig } from '../data/siteConfig'

export function Marquee() {
  const items = [...siteConfig.marquee, ...siteConfig.marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`} className="marquee-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
