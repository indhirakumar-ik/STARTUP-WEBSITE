import { useEffect, useRef, useState } from 'react'
import { site } from '../data/nepket'
import ProcessVisual from './ProcessVisual'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Process() {
  const [activeStep, setActiveStep] = useState(0)
  const stepRefs = useRef<Array<HTMLElement | null>>([])

  useEffect(() => {
    const nodes = stepRefs.current.filter((node): node is HTMLElement => node !== null)
    if (nodes.length === 0) return

    let frame = 0

    const update = () => {
      frame = 0
      const focusLine = window.innerHeight * 0.5
      let nextStep = 0
      let bestDistance = Infinity

      nodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect()
        const containsLine = rect.top <= focusLine && rect.bottom >= focusLine
        const distance = Math.abs((rect.top + rect.bottom) / 2 - focusLine)

        if (containsLine) {
          nextStep = index
          bestDistance = -1
        } else if (bestDistance >= 0 && distance < bestDistance) {
          nextStep = index
          bestDistance = distance
        }
      })

      setActiveStep(nextStep)
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])

  const current = site.process[activeStep] ?? site.process[0]

  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="process-title"
            kicker="How we work"
            title="How a product comes together."
            intro="A visible path from the first conversation to a shipped product. Scroll through the four stages — each one has a clear output and a next decision."
          />
        </Reveal>

        <div className="process-body">
          <div className="process-stage-wrap">
            <div className="process-stage">
              <div className="process-stage__top">
                <span>Product thread</span>
                <span className="process-stage__count">
                  <span className="process-stage__count-num">{current.number}</span>
                  <span aria-hidden="true"> / 04</span>
                </span>
              </div>

              <div className="process-stage__visuals">
                {site.process.map((step, index) => (
                  <div
                    key={step.id}
                    className={`process-stage__panel ${index === activeStep ? 'is-active' : ''}`}
                  >
                    <ProcessVisual variant={step.visual} />
                  </div>
                ))}
              </div>

              <nav className="process-stage__progress" aria-label="Process stages">
                {site.process.map((step, index) => (
                  <a
                    key={step.id}
                    href={`#process-${step.id}`}
                    aria-current={index === activeStep ? 'step' : undefined}
                  >
                    <span className="process-stage__progress-num">{step.number}</span>
                    <span>{step.title}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>

          <div className="process-steps">
            {site.process.map((step, index) => (
              <article
                key={step.id}
                id={`process-${step.id}`}
                className={`process-step ${index === activeStep ? 'is-active' : ''}`}
                data-step={index}
                ref={(node) => {
                  stepRefs.current[index] = node
                }}
              >
                <div className="process-step__inner">
                  <p className="process-step__number">{step.number}</p>
                  <h3>{step.title}</h3>
                  <p className="process-step__description">{step.description}</p>
                  <ul className="pill-list">
                    {step.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                  <div className="process-step__visual">
                    <ProcessVisual variant={step.visual} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
