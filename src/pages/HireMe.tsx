import { FormEvent, useState } from 'react'
import { siteConfig } from '../data/siteConfig'

export function HireMe() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = String(data.get('name') || '')
    const email = String(data.get('email') || '')
    const phone = String(data.get('phone') || '')
    const message = String(data.get('message') || '')
    const text = [
      `Halo Aulia, saya ${name}.`,
      email && `Email: ${email}`,
      phone && `Telepon: ${phone}`,
      '',
      message,
    ]
      .filter(Boolean)
      .join('\n')
    window.open(`${siteConfig.contact.whatsappHref}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <section className="hire">
      <div className="wrap hire-inner">
        <p>{siteConfig.hireIntro}</p>
        <div className="contact-grid">
          <a href={siteConfig.contact.whatsappHref} target="_blank" rel="noreferrer">
            <span>WhatsApp</span>
            {siteConfig.contact.whatsapp}
          </a>
          <a href={`mailto:${siteConfig.contact.email}`}>
            <span>Email</span>
            {siteConfig.contact.email}
          </a>
          <a href={siteConfig.contact.instagram} target="_blank" rel="noreferrer">
            <span>Instagram</span>
            {siteConfig.contact.instagramHandle}
          </a>
          <a href={siteConfig.contact.tiktok} target="_blank" rel="noreferrer">
            <span>TikTok</span>
            {siteConfig.contact.tiktokHandle}
          </a>
        </div>
        <form className="hire-form" onSubmit={onSubmit}>
          <div className="hire-fields">
            <label className="field">
              Name
              <input name="name" placeholder="Your Name" required />
            </label>
            <label className="field">
              Email
              <input name="email" type="email" placeholder="Your Email" required />
            </label>
            <label className="field">
              Phone
              <input name="phone" placeholder="Your Phone" />
            </label>
          </div>
          <label className="field message">
            Message
            <textarea name="message" placeholder="Brief kolaborasi atau pertanyaan" required />
          </label>
          <button className="btn-outline hire-submit" type="submit">
            Send via WhatsApp
          </button>
          {sent && <p className="form-note">WhatsApp sudah dibuka. Jika jendela tidak muncul, gunakan tautan WhatsApp di atas.</p>}
        </form>

        <div className="terms-block">
          <div className="kicker">
            <i /> Syarat & Ketentuan Kolaborasi
          </div>
          <ol>
            {siteConfig.terms.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
