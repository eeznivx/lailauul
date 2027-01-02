import { siteConfig } from '../data/siteConfig'

export function WhatIDo() {
  return (
    <section className="services-page">
      <div className="wrap service-grid">
        {siteConfig.services.map((service) => (
          <article className="service-item" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
