import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { BlogSidebar } from '../components/BlogSidebar'
import { Pager } from '../components/Pager'
import { siteConfig } from '../data/siteConfig'

const PER_PAGE = 2

export function BlogGrid() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(params.get('q') ?? '')
  const [page, setPage] = useState(1)
  const category = params.get('category')
  const tag = params.get('tag')

  const posts = useMemo(() => {
    return siteConfig.blogPosts.filter((post) => {
      const q = query.trim().toLowerCase()
      const matchesQuery = !q || post.title.toLowerCase().includes(q) || post.category.toLowerCase().includes(q)
      const matchesCategory = !category || post.category === category
      const matchesTag = !tag || post.tags.includes(tag)
      return matchesQuery && matchesCategory && matchesTag
    })
  }, [query, category, tag])

  const pages = Math.max(1, Math.ceil(posts.length / PER_PAGE))
  const current = Math.min(page, pages)
  const visible = posts.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  return (
    <section className="blog-layout wrap">
      <div>
        {visible.map((post) => (
          <article className="blog-card" key={post.slug}>
            <Link to={`/${post.slug}`}>
              <img src={post.image} alt="" />
            </Link>
            <div className="byline">
              <span className="author">{post.author}</span>
              <span className="dot">•</span>
              <span>{post.date}</span>
              <span>{post.category}</span>
            </div>
            <h2>
              <Link to={`/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt ?? siteConfig.blogExcerpt}</p>
            <Link className="btn-solid" to={`/${post.slug}`}>
              Read More
            </Link>
          </article>
        ))}
        {posts.length === 0 && <p>No posts match that search.</p>}
        <Pager current={current} pages={pages} onChange={setPage} />
      </div>
      <BlogSidebar
        query={query}
        onQuery={(value) => {
          setQuery(value)
          setPage(1)
          const next = new URLSearchParams(params)
          if (value) next.set('q', value)
          else next.delete('q')
          setParams(next)
        }}
      />
    </section>
  )
}
