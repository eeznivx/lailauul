import { Link, useParams } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'

export function WorkDetail() {
  const { slug } = useParams()
  const item = siteConfig.portfolio.find((entry) => entry.slug === slug)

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
              <p>{item.overview}</p>
            </div>
            <div>
              <h2>Highlights</h2>
              <ul className="objectives">
                {item.objectives.map((objective) => (
                  <li key={objective.label}>
                    ✓ <strong>{objective.label}:</strong> {objective.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="facts">
            {item.facts.map((fact) => (
              <div key={fact.label}>
                <span>{fact.label}</span>
                {fact.value}
              </div>
            ))}
          </div>
          {'showBrands' in item && item.showBrands && (
            <div className="brand-grid">
              {siteConfig.brands.map((brand) => (
                <figure className="brand-card" key={brand.name}>
                  <img src={brand.image} alt={brand.name} />
                  <figcaption>{brand.name}</figcaption>
                </figure>
              ))}
            </div>
          )}
          {'videos' in item && item.videos && (
            <div className="video-grid">
              {item.videos.map((video) => (
                <figure className="video-card" key={video.src}>
                  <video controls playsInline preload="metadata" poster={video.poster}>
                    <source src={video.src} type="video/mp4" />
                  </video>
                  <figcaption>{video.title}</figcaption>
                </figure>
              ))}
            </div>
          )}
          <div className="gallery">
            {item.gallery.map((src) => (
              <img key={src} src={src} alt="" />
            ))}
          </div>
        </div>
      </section>
      <section className="client-says wrap">
        <div className="kicker">
          <i /> Notes
        </div>
        <div>
          <blockquote>{item.note}</blockquote>
          <cite>{item.category}</cite>
        </div>
      </section>
    </>
  )
}
