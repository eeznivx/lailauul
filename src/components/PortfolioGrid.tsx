import { Link } from 'react-router-dom'
import type { PortfolioItem } from '../data/siteConfig'

export function PortfolioGrid({ items }: { items: PortfolioItem[] }) {
  return (
    <div className="portfolio-grid">
      {items.map((item) => (
        <Link key={item.slug} to={`/rt-portfolios/${item.slug}`} className="work-card">
          <img src={item.image} alt={item.title} />
          <span className="shade" />
          <h3>{item.title}</h3>
          <span className="work-meta">
            <span className="pill">{item.category}</span>
            <span>{item.year}</span>
          </span>
        </Link>
      ))}
    </div>
  )
}
