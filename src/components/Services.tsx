import { site } from '../data/nepket'
import { withBase } from '../lib/paths'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="services-title"
            kicker="What we do"
            title="Four capabilities, one product thread."
            intro="Strategy, interface, engineering, and launch support are handled together — so the product that ships is the product that was designed."
          />
        </Reveal>

        <div className="service-grid">
          {site.services.map((service, index) => (
            <Reveal key={service.id} className="service-card-wrap" delay={index * 70}>
              <article className={`service-card service-card--${service.tone}`}>
                <div className="service-card__media">
                  <img
                    src={withBase(service.image)}
                    alt={service.alt}
                    width="1200"
                    height="900"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-card__body">
                  <div className="service-card__head">
                    <span className="service-card__index" aria-hidden="true">
                      {service.index}
                    </span>
                    <h3 className="service-card__title">{service.title}</h3>
                  </div>
                  <p className="service-card__description">{service.description}</p>
                  <ul className="pill-list" aria-label={`${service.title} includes`}>
                    {service.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <a
                    className="service-card__link"
                    href="#contact"
                    aria-label={`Discuss ${service.title} with NEPKET`}
                  >
                    Discuss this service
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
