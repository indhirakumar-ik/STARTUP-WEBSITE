import { useRef } from 'react'
import { site } from '../data/jepket'
import { useHeroParallax } from '../hooks/useHeroParallax'
import { withBase } from '../lib/paths'
import HeroVisual from './HeroVisual'

export default function Hero() {
  const backdropRef = useRef<HTMLDivElement>(null)
  useHeroParallax(backdropRef)

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        <div className="hero__media" ref={backdropRef}>
          <picture>
            <source
              type="image/avif"
              srcSet={`${withBase('images/hero-atmosphere-960.avif')} 960w, ${withBase('images/hero-atmosphere-1920.avif')} 1920w`}
              sizes="100vw"
            />
            <img
              src={withBase('images/hero-atmosphere-1920.webp')}
              srcSet={`${withBase('images/hero-atmosphere-960.webp')} 960w, ${withBase('images/hero-atmosphere-1920.webp')} 1920w`}
              sizes="100vw"
              alt=""
              width="1920"
              height="1080"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <div className="hero__scrim" />
        <div className="hero__grid" />
        <div className="hero__glow hero__glow--blue" />
        <div className="hero__glow hero__glow--violet" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            <span className="status-dot" aria-hidden="true" />
            {site.eyebrow}
          </p>
          <h1 className="hero__title" id="hero-title">
            {site.headline.before}
            <span className="gradient-text">{site.headline.accent}</span>
          </h1>
          <p className="hero__summary">{site.summary}</p>

          <div className="hero__actions">
            <a className="btn btn-primary btn-lg" href="#contact">
              Start a project
              <span aria-hidden="true">↗</span>
            </a>
            <a className="btn btn-ghost btn-lg" href="#work">
              Explore our work
              <span aria-hidden="true">↓</span>
            </a>
          </div>

          <p className="hero__supporting">{site.supporting}</p>

          <ul className="hero__capabilities" aria-label="JEPKET capabilities">
            {site.capabilities.map((capability) => (
              <li key={capability}>{capability}</li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <HeroVisual />
        </div>
      </div>

      <a className="hero__scroll" href="#services">
        <span className="hero__scroll-line" aria-hidden="true" />
        Scroll to explore
      </a>
    </section>
  )
}
