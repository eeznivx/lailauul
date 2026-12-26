import { Link } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <div className="socials">
            {siteConfig.social.map((item) => (
              <a key={item.label} href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                {item.label}
              </a>
            ))}
          </div>
          <div className="copyright">
            {siteConfig.copyright.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>
        <Link className="lets-talk" to="/hire-me">
          Let&apos;s Talk
        </Link>
      </div>
    </footer>
  )
}
