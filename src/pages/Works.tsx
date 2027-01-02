import { PortfolioGrid } from '../components/PortfolioGrid'
import { siteConfig } from '../data/siteConfig'

export function Works() {
  return (
    <section className="works-page">
      <div className="wrap">
        <PortfolioGrid items={siteConfig.portfolio} />
      </div>
    </section>
  )
}
