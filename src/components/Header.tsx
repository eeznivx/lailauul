import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { siteConfig } from '../data/siteConfig'
import { FitTitle } from './FitTitle'

function pageTitle(pathname: string) {
  if (pathname === '/') return { title: siteConfig.name, badge: siteConfig.role }
  if (pathname.startsWith('/about-me')) return { title: 'About Me', badge: siteConfig.pageBadge }
  if (pathname.startsWith('/cv')) return { title: 'Lihat CV', badge: siteConfig.pageBadge }
  if (pathname.startsWith('/what-i-do')) return { title: 'What I Do', badge: siteConfig.pageBadge }
  if (pathname.startsWith('/works/') || pathname.startsWith('/rt-portfolios/')) {
    const slug = pathname.split('/')[2]
    const item = siteConfig.portfolio.find((p) => p.slug === slug)
    return { title: item?.title ?? 'Works', badge: siteConfig.pageBadge }
  }
  if (pathname.startsWith('/works') || pathname.startsWith('/my-works')) return { title: 'Works', badge: siteConfig.pageBadge }
  if (pathname.startsWith('/blog-list') || pathname === '/blog') return { title: 'Blog List', badge: siteConfig.pageBadge }
  if (pathname.startsWith('/blog/') || pathname === '/my-blog' || siteConfig.blogPosts.some((post) => pathname === `/${post.slug}`)) {
    return { title: 'My Blog', badge: siteConfig.pageBadge }
  }
  if (pathname.startsWith('/hire-me')) return { title: 'Hire Me', badge: siteConfig.pageBadge }
  return { title: siteConfig.name, badge: siteConfig.role }
}

function isActive(pathname: string, to: string) {
  if (to === '/') return pathname === '/'
  if (to === '/blog-list' || to === '/blog') {
    return (
      pathname === '/blog' ||
      pathname === '/my-blog' ||
      pathname.startsWith('/blog/') ||
      pathname.startsWith('/blog-list') ||
      siteConfig.blogPosts.some((post) => pathname === `/${post.slug}`)
    )
  }
  if (to === '/my-works' || to === '/works') return pathname.startsWith('/works') || pathname.startsWith('/my-works') || pathname.startsWith('/rt-portfolios')
  return pathname === to || pathname.startsWith(`${to}/`)
}

export function Header() {
  const { pathname } = useLocation()
  const { title, badge } = pageTitle(pathname)
  const [open, setOpen] = useState(false)
  const [blogOpen, setBlogOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
    setBlogOpen(false)
    window.scrollTo(0, 0)
    const post = siteConfig.blogPosts.find((entry) => pathname === `/${entry.slug}`)
    const work = siteConfig.portfolio.find((entry) => pathname.endsWith(`/${entry.slug}`))
    if (pathname === '/') document.title = siteConfig.siteTitle
    else if (post) document.title = `${post.title} – ${siteConfig.name}`
    else if (work && (pathname.startsWith('/rt-portfolios/') || pathname.startsWith('/works/'))) {
      document.title = `${work.title} – ${siteConfig.name}`
    } else if (pathname.startsWith('/about-me')) document.title = `About Me – ${siteConfig.name}`
    else if (pathname.startsWith('/cv')) document.title = `CV – ${siteConfig.name}`
    else if (pathname.startsWith('/what-i-do')) document.title = `What I Do – ${siteConfig.name}`
    else if (pathname.startsWith('/my-works') || pathname.startsWith('/works')) document.title = `Works – ${siteConfig.name}`
    else if (pathname.startsWith('/my-blog')) document.title = `My Blog – ${siteConfig.name}`
    else if (pathname.startsWith('/blog-list') || pathname === '/blog') document.title = `Blog List – ${siteConfig.name}`
    else if (pathname.startsWith('/hire-me')) document.title = `Hire Me – ${siteConfig.name}`
    else document.title = siteConfig.siteTitle
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="site-header">
      <div className="hero-title-wrap">
        <FitTitle text={title} />
        <div className="title-badge">{badge}</div>
        <button className="menu-toggle" aria-label="Open menu" onClick={() => setOpen(true)}>
          <span />
          <span />
          <span />
        </button>
      </div>
      <div className="nav-row">
        <nav aria-label="Primary">
          <ul className="desktop-nav">
            {siteConfig.nav.map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <>
                    <NavLink to={item.to} className={isActive(pathname, item.to) ? 'active' : ''}>
                      {item.label} <span aria-hidden="true">▾</span>
                    </NavLink>
                    <ul className="submenu">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link to={child.to}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <NavLink to={item.to} className={isActive(pathname, item.to) ? 'active' : ''} end={item.to === '/'}>
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {open && (
        <>
          <div className="drawer-backdrop" onClick={() => setOpen(false)} />
          <button className="drawer-close" aria-label="Close menu" onClick={() => setOpen(false)}>
            ×
          </button>
          <aside className="drawer" aria-label="Mobile menu">
            {siteConfig.nav.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button className="drawer-link" onClick={() => setBlogOpen((v) => !v)}>
                    {item.label}
                    <span className="chev">{blogOpen ? '▴' : '▾'}</span>
                  </button>
                  {blogOpen && (
                    <div className="sub">
                      {item.children.map((child) => (
                        <Link key={child.label} to={child.to}>
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link key={item.label} to={item.to}>
                  {item.label}
                </Link>
              ),
            )}
          </aside>
        </>
      )}
    </header>
  )
}
