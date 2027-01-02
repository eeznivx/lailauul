import { Link } from 'react-router-dom'
import { Marquee } from '../components/Marquee'
import { CalendarIcon, TagIcon } from '../components/MetaIcons'
import { ParallaxPhoto } from '../components/ParallaxPhoto'
import { PortfolioGrid } from '../components/PortfolioGrid'
import { Reveal } from '../components/Reveal'
import { Stats } from '../components/Stats'
import { siteConfig } from '../data/siteConfig'

export function Home() {
  const works = siteConfig.homePortfolioSlugs
    .map((slug) => siteConfig.portfolio.find((item) => item.slug === slug))
    .filter((item): item is (typeof siteConfig.portfolio)[number] => Boolean(item))

  return (
    <>
      <section className="home-hero">
        <div className="wrap hero-grid">
          <Reveal className="hero-copy">
            <div className="kicker">
              <i /> {siteConfig.availability}
            </div>
            <h2 className="hero-heading">
              <em>{siteConfig.locationLine.accent[0]}</em> <em>{siteConfig.locationLine.accent[1]}</em>
              <br />
              {siteConfig.locationLine.rest}
            </h2>
            <p className="hero-bio">{siteConfig.bio}</p>
            <div className="hero-actions">
              <Link className="btn-outline" to="/about-me">
                About Me
              </Link>
              <Link className="btn-outline" to="/cv">
                Lihat CV
              </Link>
            </div>
          </Reveal>
          <Reveal className="hero-photo">
            <img src={siteConfig.portrait} alt={siteConfig.portraitAlt} />
          </Reveal>
        </div>
        <Stats />
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="kicker">
              <i /> About Me
            </div>
            <h2 className="section-title">
              <span className="soft">{siteConfig.aboutHeading.lead}</span>
              {siteConfig.aboutHeading.before}
              <em>{siteConfig.aboutHeading.accent}</em>
              {siteConfig.aboutHeading.after}
            </h2>
          </Reveal>
          <Reveal className="two-col">
            <div className="spacer" />
            <p>{siteConfig.aboutColumns[0]}</p>
            <p>{siteConfig.aboutColumns[1]}</p>
          </Reveal>

          <Reveal className="services-block">
            <ParallaxPhoto src={siteConfig.serviceImage} alt="Konten beauty Aulia Laela" label="What I Do" />
            <div className="service-grid">
              {siteConfig.services.map((service) => (
                <article className="service-item" key={service.title}>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section works-home">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="kicker">
              <i /> Works
            </div>
            <h2 className="section-title works-heading">
              {siteConfig.worksHeading.before}
              <span className="soft">{siteConfig.worksHeading.lead}</span>
              {siteConfig.worksHeading.mid}
              <em>{siteConfig.worksHeading.accent}</em>
              {siteConfig.worksHeading.after}
            </h2>
          </Reveal>
          <Reveal>
            <PortfolioGrid items={works} />
          </Reveal>
        </div>
      </section>

      <Marquee />

      <section className="section blog-section">
        <div className="wrap blog-home">
          <div className="kicker">
            <i /> From the Journal
          </div>
          <div className="blog-mini-grid">
            {siteConfig.blogPosts.slice(0, siteConfig.homeBlogCount).map((post) => (
              <Link className="blog-mini" key={post.slug} to={`/${post.slug}`}>
                <img src={post.image} alt="" />
                <div>
                  <div className="meta-row">
                    <span><TagIcon /> {post.category}</span>
                    <span><CalendarIcon /> {post.date}</span>
                  </div>
                  <h3>{post.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
