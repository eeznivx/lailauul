import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarIcon, TagIcon } from '../components/MetaIcons'
import { Pager } from '../components/Pager'
import { siteConfig } from '../data/siteConfig'

export function BlogList() {
  const [page, setPage] = useState(1)
  const perPage = siteConfig.blogListPerPage
  const pages = Math.max(1, Math.ceil(siteConfig.blogPosts.length / perPage))
  const current = Math.min(page, pages)
  const visible = siteConfig.blogPosts.slice((current - 1) * perPage, current * perPage)

  return (
    <section className="blog-list-page">
      <div className="wrap">
        <div className="blog-list-grid">
          {visible.map((post) => (
            <Link className="blog-list-item" key={post.slug} to={`/${post.slug}`}>
              <img src={post.image} alt="" />
              <div>
                <div className="meta-row">
                  <span>
                    <TagIcon /> {post.category}
                  </span>
                  <span>
                    <CalendarIcon /> {post.date}
                  </span>
                </div>
                <h3>{post.title}</h3>
              </div>
            </Link>
          ))}
        </div>
        <Pager current={current} pages={pages} onChange={setPage} />
      </div>
    </section>
  )
}
