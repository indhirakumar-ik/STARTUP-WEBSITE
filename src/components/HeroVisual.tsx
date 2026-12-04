export default function HeroVisual() {
  return (
    <div className="hero-art" aria-hidden="true">
      <div className="hero-art__glow hero-art__glow--blue" />
      <div className="hero-art__glow hero-art__glow--violet" />
      <div className="hero-art__stage">
        <div className="mock-browser">
          <div className="mock-chrome">
            <span />
            <span />
            <span />
            <span className="mock-chrome__url" />
          </div>
          <div className="mock-site">
            <div className="mock-site__nav">
              <span className="mock-site__logo" />
              <span className="mock-site__navline" />
              <span className="mock-site__navline short" />
              <span className="mock-site__navline short" />
              <span className="mock-site__navbtn" />
            </div>
            <div className="mock-site__hero">
              <div className="mock-site__copy">
                <span className="mock-kicker" />
                <span className="mock-heading" />
                <span className="mock-heading short" />
                <span className="mock-text" />
                <span className="mock-text shorter" />
                <span className="mock-cta" />
              </div>
              <div className="mock-site__media">
                <span className="mock-media__orb" />
                <span className="mock-media__ring" />
                <span className="mock-media__wave" />
                <span className="mock-media__caption" />
              </div>
            </div>
            <div className="mock-site__cards">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        <div className="mock-dashboard">
          <div className="mock-dashboard__top">
            <span className="mock-dashboard__dot" />
            <span className="mock-dashboard__bar" />
            <span className="mock-dashboard__pill" />
          </div>
          <div className="mock-dashboard__body">
            <div className="mock-dashboard__side">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="mock-dashboard__main">
              <div className="mock-kpis">
                <span />
                <span />
                <span />
              </div>
              <div className="mock-chart">
                <svg viewBox="0 0 260 100" preserveAspectRatio="none" focusable="false">
                  <defs>
                    <linearGradient id="hero-chart-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#5B9CFF" stopOpacity="0.42" />
                      <stop offset="1" stopColor="#5B9CFF" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="hero-chart-line" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#5B9CFF" />
                      <stop offset="1" stopColor="#A37BFF" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0 82 C 30 76 38 46 66 52 S 102 72 126 44 S 162 22 188 36 S 228 18 260 12 V 100 H 0 Z"
                    fill="url(#hero-chart-fill)"
                  />
                  <path
                    d="M0 82 C 30 76 38 46 66 52 S 102 72 126 44 S 162 22 188 36 S 228 18 260 12"
                    fill="none"
                    stroke="url(#hero-chart-line)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="mock-bars">
                <span style={{ height: '38%' }} />
                <span style={{ height: '64%' }} />
                <span style={{ height: '48%' }} />
                <span style={{ height: '82%' }} />
                <span style={{ height: '58%' }} />
                <span style={{ height: '92%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="mock-phone">
          <span className="mock-phone__notch" />
          <div className="mock-phone__screen">
            <span className="mock-phone__eyebrow" />
            <span className="mock-phone__title" />
            <span className="mock-phone__sub" />
            <div className="mock-phone__card">
              <span className="mock-phone__orb" />
              <span className="mock-phone__cardline" />
              <span className="mock-phone__cardline short" />
            </div>
            <div className="mock-phone__rows">
              <span />
              <span />
              <span />
            </div>
            <span className="mock-phone__nav" />
          </div>
        </div>

        <span className="hero-chip hero-chip--web">Web</span>
        <span className="hero-chip hero-chip--apps">Apps</span>
        <span className="hero-chip hero-chip--saas">SaaS</span>
        <span className="hero-chip hero-chip--growth">Growth</span>
      </div>
    </div>
  )
}
