import { FormEvent, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CalendarIcon, TagIcon, UserIcon } from '../components/MetaIcons'
import { siteConfig } from '../data/siteConfig'

export function BlogPost() {
  const { slug } = useParams()
  const post = siteConfig.blogPosts.find((entry) => entry.slug === slug)
  const [comments, setComments] = useState(siteConfig.comments)
  const [sent, setSent] = useState(false)

  if (!post) {
    return (
      <section className="page-intro">
        <div className="wrap">
          <h2 className="section-title">Page not found</h2>
        </div>
      </section>
    )
  }

  const related = siteConfig.blogPosts.filter((entry) => entry.slug !== post.slug).slice(0, 2)
  const body = post.body ?? siteConfig.blogBody
  const gallery = post.gallery ?? siteConfig.blogGallery
  const quote = post.quote ?? siteConfig.blogQuote
  const sectionTitle = post.sectionTitle ?? siteConfig.blogSectionTitle
  const sectionBody = post.sectionBody ?? siteConfig.blogSectionBody

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || 'Guest')
    const text = String(data.get('comment') || '')
    if (!text.trim()) return
    setComments((prev) => [
      ...prev,
      { name, date: new Date().toLocaleString('id-ID'), text, avatar: siteConfig.author.image },
    ])
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <section className="post-hero wrap">
        <div>
          <div className="meta-row">
            <span>
              <UserIcon /> {post.author}
            </span>
            <span>
              <TagIcon /> {post.category}
            </span>
            <span>
              <CalendarIcon /> {post.date}
            </span>
          </div>
          <h1>{post.title}</h1>
        </div>
        <img src={post.image} alt="" />
      </section>
      <article className="post-body wrap">
        <p className="dropcap">{body[0]}</p>
        {body.slice(1, 3).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <div className="post-quote">
          <div className="mark">”</div>
          <p>{quote}</p>
        </div>
        {body[3] && <p>{body[3]}</p>}
        <div className="post-gallery">
          {gallery.map((src) => (
            <img key={src} src={src} alt="" />
          ))}
        </div>
        <h2>{sectionTitle}</h2>
        {sectionBody.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
        <p>
          Tags:{' '}
          {post.tags.map((tag) => (
            <Link key={tag} to={`/blog?tag=${encodeURIComponent(tag)}`}>
              {tag}{' '}
            </Link>
          ))}
        </p>
      </article>

      <section className="author-box wrap">
        <img src={siteConfig.author.image} alt="" />
        <div>
          <h3>{siteConfig.author.name}</h3>
          <p>{siteConfig.author.bio}</p>
          <div className="author-socials">
            <a href={siteConfig.contact.instagram} aria-label="Instagram" target="_blank" rel="noreferrer">ig</a>
            <a href={siteConfig.contact.tiktok} aria-label="TikTok" target="_blank" rel="noreferrer">tt</a>
            <a href={siteConfig.contact.whatsappHref} aria-label="WhatsApp" target="_blank" rel="noreferrer">wa</a>
          </div>
        </div>
      </section>

      <section className="comments wrap">
        <h2>{comments.length} comments on “{post.title}”</h2>
        {comments.map((comment, index) => (
          <div className={`comment${index > 0 ? ' reply-comment' : ''}`} key={`${comment.name}-${comment.date}`}>
            <img src={comment.avatar} alt="" />
            <div>
              <strong>{comment.name}</strong> says:
              <div>{comment.date}</div>
              <p>{comment.text}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="reply wrap">
        <h2>Leave a Reply</h2>
        <p>Your email address will not be published. Required fields are marked</p>
        <form onSubmit={onSubmit}>
          <div className="form-grid">
            <label className="field">
              Name
              <input name="name" required />
            </label>
            <label className="field">
              Email
              <input name="email" type="email" required />
            </label>
          </div>
          <label className="field">
            Comment
            <textarea name="comment" required />
          </label>
          <button className="btn-solid" type="submit">
            Post Comment
          </button>
          {sent && <p className="form-note">Your comment was added.</p>}
        </form>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="side-title">Related Post</h2>
          <div className="related-grid">
            {related.map((item) => (
              <Link className="related-item" key={item.slug} to={`/${item.slug}`}>
                <img src={item.image} alt="" />
                <div>
                  <div className="meta-row">
                    <span>{item.category}</span>
                    <span>{item.date}</span>
                  </div>
                  <h3>{item.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
