import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { site } from '../data/nepket'
import type { WorkItem } from '../types/nepket'
import { withBase } from '../lib/paths'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

export default function Work() {
  const [active, setActive] = useState<WorkItem | null>(null)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const triggerRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (active && !dialog.open) {
      dialog.showModal()
    } else if (!active && dialog.open) {
      dialog.close()
    }
  }, [active])

  useEffect(() => {
    if (!active) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [active])

  const openConcept = (item: WorkItem, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger
    setActive(item)
  }

  const closeConcept = () => {
    dialogRef.current?.close()
  }

  const handleClose = () => {
    setActive(null)
    window.setTimeout(() => triggerRef.current?.focus({ preventScroll: true }), 0)
  }

  const handleBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) closeConcept()
  }

  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="work-title"
            kicker="Selected work"
            title="Concepts with a clear point of view."
            intro="Illustrative product concepts that show how NEPKET approaches interface, system, and build. Each one is a sample, not a client engagement."
          />
        </Reveal>

        <div className="work-grid">
          {site.work.map((item, index) => (
            <Reveal
              key={item.id}
              className={`work-card-wrap work-card-wrap--${item.layout}`}
              delay={index * 90}
            >
              <article className={`work-card work-card--${item.layout}`}>
                <div className="work-card__media">
                  <img
                    src={withBase(item.image)}
                    alt={item.alt}
                    width="1200"
                    height="900"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="concept-badge">Sample concept</span>
                </div>
                <div className="work-card__body">
                  <p className="work-card__category">{item.category}</p>
                  <h3 className="work-card__title">{item.title}</h3>
                  <p className="work-card__summary">{item.summary}</p>
                  <div className="work-card__footer">
                    <ul className="tag-list" aria-label={`${item.title} topics`}>
                      {item.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                    <button
                      className="work-card__button"
                      type="button"
                      aria-haspopup="dialog"
                      onClick={(event) => openConcept(item, event.currentTarget)}
                    >
                      View concept
                      <span aria-hidden="true">↗</span>
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="work-note">
          All work above is shown as an illustrative sample concept. It does not represent a client
          project, live product, or verified outcome.
        </p>
      </div>

      <dialog
        ref={dialogRef}
        className="work-dialog"
        aria-labelledby="work-dialog-title"
        onClose={handleClose}
        onClick={handleBackdropClick}
      >
        {active ? (
          <div className="work-dialog__inner">
            <button
              className="work-dialog__close"
              type="button"
              onClick={closeConcept}
              aria-label="Close concept details"
              autoFocus
            >
              <span aria-hidden="true">×</span>
            </button>

            <div className="work-dialog__media">
              <img src={withBase(active.image)} alt={active.alt} width="1200" height="900" />
            </div>

            <div className="work-dialog__content">
              <span className="concept-badge concept-badge--inline">
                Sample concept — not a client project
              </span>
              <div>
                <p className="eyebrow">{active.category}</p>
                <h2 id="work-dialog-title">{active.title}</h2>
              </div>
              <p className="work-dialog__description">{active.description}</p>

              <div className="work-dialog__explores">
                <h3>What the concept explores</h3>
                <ul>
                  {active.explores.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>

              <ul className="tag-list" aria-label={`${active.title} topics`}>
                {active.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>

              <div className="work-dialog__foot">
                <p>
                  This is an illustrative concept created to demonstrate design and development
                  approach.
                </p>
                <a className="btn btn-primary" href="#contact" onClick={closeConcept}>
                  Discuss a similar project
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  )
}
