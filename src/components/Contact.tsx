import { site } from '../data/jepket'
import { mailtoHref } from '../lib/paths'
import Reveal from './Reveal'

export default function Contact() {
  const emailHref = mailtoHref(site.email, site.emailSubject)

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-panel__glow" aria-hidden="true" />
            <p className="eyebrow">Start a conversation</p>
            <h2 id="contact-title">Have a product in mind?</h2>
            <p className="contact-panel__lead">
              Tell us what you are building, what is already in place, and what needs to move next.
              We will reply with a clear view of how JEPKET can help.
            </p>
            <a className="btn btn-primary btn-lg" href={emailHref}>
              Email JEPKET
              <span aria-hidden="true">↗</span>
            </a>
            <p className="contact-email">
              <span>Or write to</span>{' '}
              <a href={emailHref}>{site.email}</a>
            </p>
            <p className="contact-note">{site.emailNote}</p>
            <ul className="contact-chips" aria-label="Typical starting points">
              <li>New website</li>
              <li>Product application</li>
              <li>SaaS platform</li>
              <li>Marketing support</li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
