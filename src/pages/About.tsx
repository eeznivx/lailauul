import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { Stats } from '../components/Stats'
import { siteConfig } from '../data/siteConfig'

function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setOn(true)
        io.disconnect()
      }
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const left = siteConfig.skills.slice(0, 3)
  const right = siteConfig.skills.slice(3)

  const render = (skill: (typeof siteConfig.skills)[number]) => (
    <div className="skill-row" key={skill.name}>
      <div className="skill-name">{skill.name}</div>
      <div className="skill-track">
        <div className="skill-fill" style={{ width: on ? '100%' : '0%' }} />
      </div>
    </div>
  )

  return (
    <div className="skills wrap" ref={ref}>
      <div className="kicker">
        <i /> My Skills
      </div>
      <div className="skill-cols">
        <div>{left.map(render)}</div>
        <div>{right.map(render)}</div>
      </div>
    </div>
  )
}

function Highlights() {
  const [page, setPage] = useState(0)
  const [perPage, setPerPage] = useState(() => (typeof window !== 'undefined' && window.innerWidth <= 767 ? 1 : 3))
  const pages = Math.ceil(siteConfig.highlights.length / perPage)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)')
    const sync = () => {
      setPerPage(media.matches ? 1 : 3)
      setPage(0)
    }
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])
  const visible = siteConfig.highlights.slice(page * perPage, page * perPage + perPage)

  return (
    <div className="quotes wrap">
      <div className="kicker">
        <i /> Brand Highlights
      </div>
      <div>
        <div className="quote-grid">
          {visible.map((item) => (
            <article className="quote-card" key={item.name}>
              <img src={item.image} alt={item.name} />
              <span className="quote-mark">”</span>
              <h3>{item.name}</h3>
              <div className="role">{item.role}</div>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className="dots">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              className={i === page ? 'on' : ''}
              aria-label={`Highlights page ${i + 1}`}
              onClick={() => setPage(i)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export function About() {
  return (
    <>
      <section className="page-intro">
        <div className="wrap">
          <Reveal className="section-head">
            <div className="kicker">
              <i /> Who I Am
            </div>
            <h2 className="section-title">
              <span className="soft">{siteConfig.aboutHeading.lead}</span>
              {siteConfig.aboutHeading.before}
              <em>{siteConfig.aboutHeading.accent}</em>
              {siteConfig.aboutHeading.after}
            </h2>
          </Reveal>
          <Reveal className="two-col about-copy">
            <div className="spacer" />
            <p>{siteConfig.aboutColumns[0]}</p>
            <p>{siteConfig.aboutColumns[1]}</p>
          </Reveal>
          <div className="about-actions">
            <Link className="btn-outline" to="/cv">
              Lihat CV
            </Link>
            <a className="btn-outline" href={siteConfig.cv.pdf} download={siteConfig.cv.downloadName}>
              Unduh CV
            </a>
          </div>
        </div>
      </section>

      <Skills />

      <div className="timeline wrap">
        <div className="kicker">
          <i /> Experiences
        </div>
        <div className="timeline-grid">
          {siteConfig.experiences.map((item) => (
            <article className="timeline-item" key={`${item.title}-${item.place}`}>
              <div className="when">{item.period}</div>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="timeline wrap">
        <div className="kicker">
          <i /> Education
        </div>
        <div className="timeline-grid">
          {siteConfig.education.map((item) => (
            <article className="timeline-item" key={item.title}>
              <div className="when">{item.year}</div>
              <h3>{item.title}</h3>
              <p>{item.place}</p>
            </article>
          ))}
        </div>
      </div>

      <Highlights />
      <div className="about-stats">
        <Stats />
      </div>
    </>
  )
}
