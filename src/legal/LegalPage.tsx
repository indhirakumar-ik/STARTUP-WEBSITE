import BrandMark from '../components/BrandMark'
import { legalContent } from '../data/jepket'
import { withBase } from '../lib/paths'

export default function LegalPage() {
  const isTerms = window.location.pathname.toLowerCase().includes('terms')
  const content = isTerms ? legalContent.terms : legalContent.privacy
  const year = new Date().getFullYear()

  return (
    <div className="legal">
      <header className="legal-header">
        <div className="container legal-header__inner">
          <a className="brand" href={withBase('')} aria-label="JEPKET, back to the website">
            <BrandMark className="brand-mark" />
            <span className="brand-name">JEPKET</span>
          </a>
          <a className="legal-header__back" href={withBase('')}>
            <span aria-hidden="true">←</span> Back to site
          </a>
        </div>
      </header>

      <main className="legal-main container">
        <a className="legal-back" href={withBase('')}>
          <span aria-hidden="true">←</span> Back to JEPKET
        </a>

        <p className="eyebrow">Legal</p>
        <h1>{content.title}</h1>
        <p className="legal-intro">{content.intro}</p>
        <p className="legal-meta">
          Starter copy <span aria-hidden="true">·</span> Last updated: [add date]
        </p>

        <div className="legal-callout" role="note">
          <strong>Editable placeholder.</strong> This page is a clear starting point, not reviewed
          legal advice. Replace it with copy reviewed for the final business and jurisdiction before
          launch.
        </div>

        {content.sections.map((section) => (
          <section className="legal-section" key={section.heading}>
            <h2>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <div className="legal-actions">
          <a className="btn btn-primary" href={withBase('')}>
            Return to the site
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </main>

      <footer className="legal-footer">
        <div className="container legal-footer__inner">
          <p>© {year} JEPKET. All rights reserved.</p>
          <nav aria-label="Legal">
            <a href={withBase('privacy.html')}>Privacy</a>
            <a href={withBase('terms.html')}>Terms</a>
          </nav>
        </div>
      </footer>
    </div>
  )
}
