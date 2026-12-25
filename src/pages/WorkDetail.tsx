import { Link, useParams } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'

export function WorkDetail() {
  const { slug } = useParams()
  const item = siteConfig.portfolio.find((entry) => entry.slug === slug)
  const detail = siteConfig.projectDetail

  if (!item) {
    return (
      <section className="project">
        <div className="wrap">
          <p>Project not found.</p>
          <Link to="/my-works">Back to works</Link>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="project">
        <div className="wrap">
          <div className="project-top">
            <div className="kicker">
              <i /> Project Details
            </div>
            <div>
              <h2>Overview</h2>
              <p>{detail.overview}</p>
            </div>
            <div>
              <h2>Objectives</h2>
              <ul className="objectives">
                {detail.objectives.map((objective) => (
                  <li key={objective.label}>
                    ✓ <strong>{objective.label}:</strong> {objective.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="facts">
            <div>
              <span>Category</span>
              {detail.category}
            </div>
            <div>
              <span>Awards</span>
              {detail.awards}
            </div>
            <div>
              <span>Client</span>
              {detail.client}
            </div>
            <div>
              <span>Year</span>
              {detail.year}
            </div>
          </div>
          <div className="gallery">
            {detail.gallery.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
        </div>
      </section>
      <section className="client-says wrap">
        <div className="kicker">
          <i /> Client Says
        </div>
        <div>
          <blockquote>{siteConfig.testimonialQuote}</blockquote>
          <cite>{detail.clientName}</cite>
        </div>
      </section>
    </>
  )
}
