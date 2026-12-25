import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ClockIcon } from './MetaIcons'
import { siteConfig } from '../data/siteConfig'

export function BlogSidebar({
  query,
  onQuery,
}: {
  query: string
  onQuery: (value: string) => void
}) {
  const [draft, setDraft] = useState(query)
  const navigate = useNavigate()

  const recent = useMemo(() => siteConfig.blogPosts.slice(0, 3), [])

  return (
    <aside className="sidebar">
      <div className="widget">
        <label className="search-label" htmlFor="blog-search">
          Search
        </label>
        <form
          className="search-row"
          onSubmit={(event) => {
            event.preventDefault()
            onQuery(draft)
          }}
        >
          <input
            id="blog-search"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Search posts"
          />
          <button type="submit" aria-label="Search">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
        </form>
      </div>
      <div className="widget">
        <h3>Categories</h3>
        {siteConfig.categories.map((category) => (
          <button key={category} className="linkish" onClick={() => navigate(`/blog?category=${encodeURIComponent(category)}`)}>
            {category}
          </button>
        ))}
      </div>
      <div className="widget">
        <h3>Recent Post</h3>
        {recent.map((post) => (
          <Link className="recent" key={post.slug} to={`/${post.slug}`}>
            <img src={post.image} alt="" />
            <div>
              <div className="meta-row">
                <span>
                  <ClockIcon /> {post.date}
                </span>
              </div>
              <div className="recent-title">{post.title}</div>
            </div>
          </Link>
        ))}
      </div>
      <div className="widget">
        <h3>Tags</h3>
        <div className="tag-cloud">
          {siteConfig.tags.map((tag) => (
            <button key={tag.name} onClick={() => navigate(`/blog?tag=${encodeURIComponent(tag.name)}`)}>
              {tag.name} ({tag.count})
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}
