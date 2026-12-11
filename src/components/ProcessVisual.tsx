import { useId } from 'react'
import type { ProcessStep } from '../types/jepket'

interface ProcessVisualProps {
  variant: ProcessStep['visual']
}

export default function ProcessVisual({ variant }: ProcessVisualProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const lineId = `pvis-line-${uid}`
  const fillId = `pvis-fill-${uid}`

  return (
    <div className={`pvis pvis--${variant}`} aria-hidden="true">
      <span className="pvis__grid" />

      {variant === 'discover' ? (
        <>
          <svg
            className="pvis__wires"
            viewBox="0 0 600 420"
            preserveAspectRatio="none"
            focusable="false"
          >
            <defs>
              <linearGradient id={lineId} x1="0" y1="0" x2="1" y2="1">
                <stop stopColor="#5B9CFF" />
                <stop offset="1" stopColor="#9B7BFF" />
              </linearGradient>
            </defs>
            <path
              d="M150 92 C 230 110 260 138 340 148"
              fill="none"
              stroke={`url(#${lineId})`}
              strokeWidth="2"
              strokeDasharray="5 8"
              strokeLinecap="round"
            />
            <path
              d="M360 170 C 300 230 250 250 188 286"
              fill="none"
              stroke={`url(#${lineId})`}
              strokeWidth="2"
              strokeDasharray="5 8"
              strokeLinecap="round"
            />
            <path
              d="M222 300 C 300 316 356 300 424 260"
              fill="none"
              stroke={`url(#${lineId})`}
              strokeWidth="2"
              strokeDasharray="5 8"
              strokeLinecap="round"
            />
            <circle cx="150" cy="92" r="4" fill="#5B9CFF" />
            <circle cx="424" cy="260" r="4" fill="#9B7BFF" />
          </svg>

          <span className="pvis__node pvis__node--goal">
            <i />
            Goals
          </span>
          <span className="pvis__node pvis__node--audience">
            <i />
            Audience
          </span>
          <span className="pvis__node pvis__node--scope">
            <i />
            Scope
          </span>

          <div className="pvis__note">
            <span className="pvis__note-kicker">Product brief</span>
            <span className="pvis__wire pvis__wire--90" />
            <span className="pvis__wire pvis__wire--70" />
            <span className="pvis__wire pvis__wire--50" />
            <div className="pvis__note-checks">
              <span />
              <span />
              <span />
            </div>
          </div>

          <span className="pvis__pulse" />
          <span className="pvis__pill">01 / Discover</span>
        </>
      ) : null}

      {variant === 'design' ? (
        <>
          <div className="pvis__frame pvis__frame--main">
            <span className="pvis__frame-bar" />
            <span className="pvis__wire pvis__wire--40 accent" />
            <span className="pvis__wire pvis__wire--80" />
            <span className="pvis__wire pvis__wire--60" />
            <div className="pvis__thumbs">
              <span />
              <span />
              <span />
            </div>
            <div className="pvis__frame-row">
              <span className="pvis__cta" />
              <span className="pvis__ghost" />
            </div>
          </div>

          <div className="pvis__frame pvis__frame--side">
            <span className="pvis__frame-bar" />
            <span className="pvis__wire pvis__wire--70" />
            <span className="pvis__wire pvis__wire--90" />
            <span className="pvis__wire pvis__wire--40" />
            <div className="pvis__thumb-stack">
              <span />
              <span />
            </div>
          </div>

          <div className="pvis__swatches">
            <span />
            <span />
            <span />
            <span />
          </div>

          <span className="pvis__pill">02 / Design</span>
        </>
      ) : null}

      {variant === 'build' ? (
        <>
          <div className="pvis__code">
            <span className="pvis__code-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="pvis__wire pvis__wire--30 accent" />
            <span className="pvis__wire pvis__wire--70" />
            <span className="pvis__wire pvis__wire--54" />
            <span className="pvis__wire pvis__wire--82" />
            <span className="pvis__wire pvis__wire--62" />
            <span className="pvis__wire pvis__wire--44" />
            <span className="pvis__wire pvis__wire--76" />
            <span className="pvis__wire pvis__wire--36" />
          </div>

          <div className="pvis__device">
            <span className="pvis__device-top">
              <i />
              <i />
              <i />
            </span>
            <div className="pvis__device-body">
              <span className="pvis__wire pvis__wire--38 accent" />
              <span className="pvis__wire pvis__wire--74" />
              <div className="pvis__device-grid">
                <span />
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>

          <span className="pvis__chip">
            <i />
            Reviewable stages
          </span>

          <span className="pvis__pill">03 / Build</span>
        </>
      ) : null}

      {variant === 'launch' ? (
        <>
          <div className="pvis__chart">
            <div className="pvis__chart-head">
              <span className="pvis__wire pvis__wire--34" />
              <span className="pvis__legend">
                <i />
                <i />
              </span>
            </div>
            <svg viewBox="0 0 300 120" preserveAspectRatio="none" focusable="false">
              <defs>
                <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                  <stop stopColor="#5B9CFF" stopOpacity="0.34" />
                  <stop offset="1" stopColor="#5B9CFF" stopOpacity="0" />
                </linearGradient>
                <linearGradient id={lineId} x1="0" y1="0" x2="1" y2="0">
                  <stop stopColor="#5B9CFF" />
                  <stop offset="1" stopColor="#9B7BFF" />
                </linearGradient>
              </defs>
              <path
                d="M0 96 C 28 88 40 70 64 74 S 100 92 124 63 S 158 48 182 55 S 220 30 244 38 S 274 18 300 16 V 120 H 0 Z"
                fill={`url(#${fillId})`}
              />
              <path
                d="M0 96 C 28 88 40 70 64 74 S 100 92 124 63 S 158 48 182 55 S 220 30 244 38 S 274 18 300 16"
                fill="none"
                stroke={`url(#${lineId})`}
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="pvis__stat pvis__stat--a">
            <span className="pvis__wire pvis__wire--44" />
            <strong>Release</strong>
          </div>
          <div className="pvis__stat pvis__stat--b">
            <span className="pvis__wire pvis__wire--34" />
            <strong>Learn</strong>
          </div>

          <div className="pvis__launch-bars">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>

          <span className="pvis__pill">04 / Launch &amp; Improve</span>
        </>
      ) : null}
    </div>
  )
}
