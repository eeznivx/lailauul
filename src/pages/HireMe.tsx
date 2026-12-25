import { FormEvent, useState } from 'react'
import { siteConfig } from '../data/siteConfig'

export function HireMe() {
  const [sent, setSent] = useState(false)

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
    event.currentTarget.reset()
  }

  return (
    <section className="hire">
      <div className="wrap hire-inner">
        <p>{siteConfig.hireIntro}</p>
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
            <textarea name="message" placeholder="Your Message" required />
          </label>
          <button className="btn-outline hire-submit" type="submit">
            Send Message
          </button>
          {sent && <p className="form-note">Thank you. Your message has been received.</p>}
        </form>
      </div>
    </section>
  )
}
