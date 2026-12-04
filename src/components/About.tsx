import { site } from '../data/nepket'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="about-title"
            kicker="Why NEPKET"
            title="One team, from first sketch to shipped product."
            intro="NEPKET is a software studio built around a single product thread: strategy, interface design, engineering, and launch support stay connected from the start."
          />
        </Reveal>

        <div className="about-grid">
          <Reveal className="about-statement-wrap">
            <div className="about-statement">
              <p className="about-statement__text">
                Most products lose momentum between the people who decide, the people who design,
                and the people who build. NEPKET keeps those conversations in{' '}
                <strong>one continuous thread</strong>, so the details survive all the way to
                launch.
              </p>
              <ul className="about-capabilities" aria-label="What one team covers">
                {site.capabilities.map((capability) => (
                  <li key={capability}>{capability}</li>
                ))}
              </ul>
              <div className="about-statement__foot">
                <span className="status-dot" aria-hidden="true" />
                Design, development, SaaS, and launch support in one place.
              </div>
            </div>
          </Reveal>

          <div className="principles">
            {site.principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 70}>
                <article className="principle">
                  <span className="principle__number" aria-hidden="true">
                    {principle.number}
                  </span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.description}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
