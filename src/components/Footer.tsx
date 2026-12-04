import { site } from '../data/nepket'
import { mailtoHref, withBase } from '../lib/paths'
import BrandMark from './BrandMark'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a className="brand" href="#top" aria-label="NEPKET, back to top">
              <BrandMark className="brand-mark" />
              <span className="brand-name">NEPKET</span>
            </a>
            <p>
              A software studio designing and building websites, applications, and SaaS products —
              with digital marketing that helps the right people find them.
            </p>
          </div>

          <div>
            <p className="footer-heading">Explore</p>
            <nav className="footer-links" aria-label="Footer">
              {site.nav.map((link) => (
                <a key={link.href} href={link.href}>
                  {link.label}
                </a>
              ))}
              <a href="#process">Process</a>
            </nav>
          </div>

          <div>
            <p className="footer-heading">Contact</p>
            <div className="footer-links">
              <a href={mailtoHref(site.email, site.emailSubject)}>{site.email}</a>
              <span className="footer-placeholder">Demo inbox — replace before launch</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} NEPKET. All rights reserved.</p>
          <p className="footer-note">Sample concepts are illustrative, not client work.</p>
          <div className="footer-legal">
            <a href={withBase('privacy.html')}>Privacy</a>
            <a href={withBase('terms.html')}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
