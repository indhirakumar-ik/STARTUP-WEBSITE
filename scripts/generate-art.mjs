import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const SOURCE_DIR = path.join(ROOT, 'art-source')
const IMAGE_DIR = path.join(ROOT, 'public', 'images')

const commonDefs = `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#04070e"/>
      <stop offset="0.55" stop-color="#070d1a"/>
      <stop offset="1" stop-color="#0a1121"/>
    </linearGradient>
    <radialGradient id="glowBlue" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#3f7cff" stop-opacity="0.58"/>
      <stop offset="0.55" stop-color="#2f63ff" stop-opacity="0.18"/>
      <stop offset="1" stop-color="#2f63ff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowViolet" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#9a7bff" stop-opacity="0.5"/>
      <stop offset="0.55" stop-color="#7c5cff" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#7c5cff" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glowCyan" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="#52d8ff" stop-opacity="0.38"/>
      <stop offset="1" stop-color="#52d8ff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#5b9cff"/>
      <stop offset="1" stop-color="#9a7bff"/>
    </linearGradient>
    <linearGradient id="accentSoft" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a8c8ff" stop-opacity="0.28"/>
      <stop offset="1" stop-color="#9a7bff" stop-opacity="0.06"/>
    </linearGradient>
    <linearGradient id="white" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f7f9ff"/>
      <stop offset="1" stop-color="#dce5f5"/>
    </linearGradient>
    <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0c1426"/>
      <stop offset="1" stop-color="#111b31"/>
    </linearGradient>
    <linearGradient id="screenAlt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#101a30"/>
      <stop offset="1" stop-color="#080e1c"/>
    </linearGradient>
    <linearGradient id="art" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1f65ff"/>
      <stop offset="0.48" stop-color="#5b9cff"/>
      <stop offset="1" stop-color="#a87cff"/>
    </linearGradient>
    <linearGradient id="artDeep" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#122f77"/>
      <stop offset="0.55" stop-color="#284cae"/>
      <stop offset="1" stop-color="#6e50c8"/>
    </linearGradient>
    <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#2b3a58"/>
      <stop offset="0.35" stop-color="#0a1020"/>
      <stop offset="1" stop-color="#1b2740"/>
    </linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0.13"/>
      <stop offset="1" stop-color="#ffffff" stop-opacity="0.02"/>
    </linearGradient>
    <filter id="shadow" x="-35%" y="-35%" width="170%" height="180%">
      <feDropShadow dx="0" dy="30" stdDeviation="28" flood-color="#000000" flood-opacity="0.58"/>
    </filter>
    <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
      <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#000000" flood-opacity="0.36"/>
    </filter>
    <filter id="blur48" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="48"/>
    </filter>
    <filter id="blur22" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur stdDeviation="22"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="linear" slope="0.055"/>
      </feComponentTransfer>
    </filter>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="#ffffff" stroke-opacity="0.04"/>
    </pattern>
    <pattern id="dotGrid" width="26" height="26" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.2" fill="#9ab6ea" fill-opacity="0.16"/>
    </pattern>
  </defs>
`

function stage({ violet = false } = {}) {
  return `
    <rect width="1200" height="900" fill="url(#bg)"/>
    <ellipse cx="${violet ? 820 : 720}" cy="${violet ? 210 : 190}" rx="520" ry="330" fill="url(#${violet ? 'glowViolet' : 'glowBlue'})" filter="url(#blur48)"/>
    <ellipse cx="${violet ? 300 : 280}" cy="${violet ? 680 : 720}" rx="440" ry="300" fill="url(#${violet ? 'glowCyan' : 'glowViolet'})" filter="url(#blur48)"/>
    <rect width="1200" height="900" fill="url(#grid)"/>
    <rect width="1200" height="900" fill="url(#dotGrid)"/>
    <rect x="0" y="0" width="1200" height="1" fill="#ffffff" fill-opacity="0.09"/>
    <rect width="1200" height="900" filter="url(#grain)" opacity="0.7"/>
  `
}

function bar(x, y, w, h, fill = '#ffffff', opacity = 0.22, rx = 99) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" fill-opacity="${opacity}"/>`
}

let uid = 0
function nextId(prefix) {
  uid += 1
  return `${prefix}-${uid}`
}

function browserFrame({ x, y, w, h, rotate = 0, light = true, tone = 'blue', content = 'website', opacity = 1 }) {
  const id = nextId('browser')
  const fill = light ? 'url(#white)' : 'url(#screen)'
  const frameStroke = light ? '#ffffff' : '#a9c7ff'
  const topBar = light ? '#e7edf8' : '#0a1120'
  const topBarOpacity = light ? 1 : 0.85
  const dotColors = light ? ['#ff8d86', '#ffd37a', '#7ee2b8'] : ['#ff8d86', '#ffd37a', '#7ee2b8']
  const ink = light ? '#0a1222' : '#eef4ff'
  const muted = light ? '#64748b' : '#a8b7d4'
  const accent = tone === 'violet' ? '#8e6dff' : '#3f7cff'
  const artFill = tone === 'violet' ? 'url(#artDeep)' : 'url(#art)'

  const body = content === 'dashboard'
    ? dashboardContent({ w, h, light, ink, muted, accent, artFill })
    : content === 'editorial'
      ? editorialContent({ w, h, light, ink, muted, accent, artFill })
      : websiteContent({ w, h, light, ink, muted, accent, artFill })

  return `
    <g transform="translate(${x} ${y}) rotate(${rotate})" filter="url(#shadow)" opacity="${opacity}">
      <rect width="${w}" height="${h}" rx="22" fill="${fill}" stroke="${frameStroke}" stroke-opacity="${light ? 0.8 : 0.16}" stroke-width="1.2"/>
      <clipPath id="${id}-clip"><rect width="${w}" height="${h}" rx="22"/></clipPath>
      <g clip-path="url(#${id}-clip)">
        <rect x="0" y="0" width="${w}" height="42" fill="${topBar}" fill-opacity="${topBarOpacity}"/>
        <circle cx="22" cy="21" r="4.5" fill="${dotColors[0]}" fill-opacity="0.85"/>
        <circle cx="38" cy="21" r="4.5" fill="${dotColors[1]}" fill-opacity="0.85"/>
        <circle cx="54" cy="21" r="4.5" fill="${dotColors[2]}" fill-opacity="0.85"/>
        <rect x="${w * 0.26}" y="12" width="${w * 0.48}" height="18" rx="9" fill="${light ? '#d4ddeb' : '#ffffff'}" fill-opacity="${light ? 0.9 : 0.06}"/>
        ${body}
      </g>
      <rect x="0.6" y="0.6" width="${w - 1.2}" height="${h - 1.2}" rx="21.5" fill="none" stroke="#ffffff" stroke-opacity="${light ? 0.7 : 0.12}"/>
    </g>
  `
}

function websiteContent({ w, h, light, ink, muted, accent, artFill }) {
  const pad = Math.round(w * 0.055)
  const heroTop = Math.round(h * 0.17)
  const leftW = Math.round(w * 0.46)
  const artX = Math.round(w * 0.58)
  const artW = Math.round(w * 0.34)
  const artH = Math.round(h * 0.42)
  const cardY = Math.round(h * 0.77)
  const cardW = Math.round((w - pad * 2 - 20) / 3)
  const cardH = Math.round(h * 0.15)
  return `
    <g transform="translate(${pad} ${heroTop})">
      ${bar(0, 0, 54, 7, accent, 1)}
      ${bar(0, 30, leftW * 0.96, 20, ink, light ? 0.9 : 0.9, 6)}
      ${bar(0, 60, leftW * 0.68, 20, ink, light ? 0.9 : 0.9, 6)}
      ${bar(0, 104, leftW * 0.92, 7, muted, 0.4)}
      ${bar(0, 120, leftW * 0.82, 7, muted, 0.32)}
      ${bar(0, 136, leftW * 0.58, 7, muted, 0.24)}
      <rect x="0" y="168" width="132" height="34" rx="17" fill="${accent}"/>
      <rect x="144" y="168" width="108" height="34" rx="17" fill="none" stroke="${ink}" stroke-opacity="${light ? 0.22 : 0.28}"/>
    </g>
    <g transform="translate(${artX} ${heroTop - 10})">
      <rect width="${artW}" height="${artH}" rx="18" fill="${artFill}" filter="url(#softShadow)"/>
      <circle cx="${artW * 0.72}" cy="${artH * 0.28}" r="${artW * 0.18}" fill="#ffffff" fill-opacity="0.2"/>
      <circle cx="${artW * 0.72}" cy="${artH * 0.28}" r="${artW * 0.1}" fill="#ffffff" fill-opacity="0.24"/>
      <path d="M0 ${artH * 0.78} Q ${artW * 0.28} ${artH * 0.4} ${artW * 0.52} ${artH * 0.68} T ${artW} ${artH * 0.52} V ${artH} H 0 Z" fill="#ffffff" fill-opacity="0.14"/>
      ${bar(18, 24, artW * 0.26, 6, '#ffffff', 0.7)}
      ${bar(18, 38, artW * 0.4, 6, '#ffffff', 0.4)}
    </g>
    <g transform="translate(${pad} ${cardY})">
      ${[0, 1, 2].map((i) => `
        <g transform="translate(${i * (cardW + 10)} 0)">
          <rect width="${cardW}" height="${cardH}" rx="12" fill="${light ? '#ffffff' : '#ffffff'}" fill-opacity="${light ? 0.64 : 0.045}" stroke="${light ? ink : '#ffffff'}" stroke-opacity="${light ? 0.08 : 0.08}"/>
          <circle cx="18" cy="${cardH * 0.34}" r="9" fill="${accent}" fill-opacity="${0.95 - i * 0.18}"/>
          ${bar(34, cardH * 0.25, cardW * 0.44, 6, ink, 0.55)}
          ${bar(18, cardH * 0.66, cardW * 0.66, 5, muted, 0.35)}
        </g>`).join('')}
    </g>
  `
}

function editorialContent({ w, h, light, ink, muted, accent, artFill }) {
  const pad = Math.round(w * 0.05)
  return `
    <g transform="translate(${pad} 66)">
      <circle cx="10" cy="10" r="9" fill="${accent}"/>
      ${bar(30, 7, 62, 6, ink, 0.62)}
      ${bar(w - 200, 7, 42, 6, muted, 0.35)}
      ${bar(w - 148, 7, 42, 6, muted, 0.35)}
      ${bar(w - 96, 7, 42, 6, muted, 0.35)}
      <path d="M0 38 H ${w - pad * 2}" stroke="${light ? ink : '#ffffff'}" stroke-opacity="0.1"/>
      ${bar(0, 74, w * 0.48, 18, ink, 0.88, 5)}
      ${bar(0, 104, w * 0.4, 18, ink, 0.88, 5)}
      ${bar(0, 146, w * 0.33, 7, muted, 0.4)}
      ${bar(0, 162, w * 0.29, 7, muted, 0.3)}
      <rect x="0" y="192" width="116" height="32" rx="16" fill="${accent}"/>
      <rect x="${w * 0.56}" y="66" width="${w * 0.38}" height="${h * 0.35}" rx="16" fill="${artFill}" filter="url(#softShadow)"/>
      <circle cx="${w * 0.8}" cy="${h * 0.16}" r="${w * 0.07}" fill="#ffffff" fill-opacity="0.18"/>
      <path d="M ${w * 0.56} ${h * 0.33} Q ${w * 0.7} ${h * 0.2} ${w * 0.78} ${h * 0.3} T ${w * 0.94} ${h * 0.25} V ${h * 0.41} H ${w * 0.56} Z" fill="#ffffff" fill-opacity="0.12"/>
      <g transform="translate(0 ${h * 0.55})">
        ${[0, 1, 2].map((i) => `
          <g transform="translate(${i * (w * 0.31)} 0)">
            <rect width="${w * 0.28}" height="${h * 0.2}" rx="12" fill="${light ? '#ffffff' : '#ffffff'}" fill-opacity="${light ? 0.72 : 0.05}" stroke="${light ? ink : '#ffffff'}" stroke-opacity="${light ? 0.08 : 0.09}"/>
            <rect x="12" y="12" width="${w * 0.28 - 24}" height="${h * 0.08}" rx="7" fill="${artFill}" fill-opacity="0.8"/>
            ${bar(12, h * 0.15, w * 0.16, 5, ink, 0.45)}
            ${bar(12, h * 0.18, w * 0.12, 4, muted, 0.3)}
          </g>`).join('')}
      </g>
    </g>
  `
}

function dashboardContent({ w, h, light, ink, muted, accent, artFill }) {
  const side = Math.round(w * 0.17)
  const pad = 24
  const mainX = side + 24
  const mainW = w - mainX - pad
  const cardY = 96
  const cardW = (mainW - 24) / 3
  return `
    <rect x="0" y="42" width="${side}" height="${h - 42}" fill="${light ? '#e8eef8' : '#070d19'}" fill-opacity="${light ? 1 : 0.82}"/>
    <circle cx="26" cy="72" r="10" fill="url(#accent)"/>
    ${bar(44, 67, side * 0.44, 6, ink, 0.55)}
    ${bar(26, 112, side * 0.54, 6, accent, 0.85)}
    ${bar(26, 134, side * 0.62, 5, muted, 0.35)}
    ${bar(26, 154, side * 0.5, 5, muted, 0.28)}
    ${bar(26, 174, side * 0.58, 5, muted, 0.28)}
    <rect x="${mainX}" y="70" width="${mainW * 0.3}" height="12" rx="6" fill="${ink}" fill-opacity="0.82"/>
    <rect x="${mainX + mainW - 140}" y="64" width="72" height="24" rx="12" fill="${accent}" fill-opacity="0.9"/>
    <rect x="${mainX + mainW - 60}" y="64" width="60" height="24" rx="12" fill="${ink}" fill-opacity="0.08"/>
    ${[0, 1, 2].map((i) => `
      <g transform="translate(${mainX + i * (cardW + 12)} ${cardY})">
        <rect width="${cardW}" height="86" rx="12" fill="${light ? '#ffffff' : '#ffffff'}" fill-opacity="${light ? 0.78 : 0.05}" stroke="${light ? ink : '#ffffff'}" stroke-opacity="${light ? 0.08 : 0.08}"/>
        ${bar(14, 16, cardW * 0.34, 5, muted, 0.38)}
        ${bar(14, 34, cardW * 0.5, 12, ink, 0.75, 4)}
        <path d="M14 66 Q ${cardW * 0.26} 48 ${cardW * 0.42} 60 T ${cardW * 0.72} 54 T ${cardW - 14} 62" fill="none" stroke="${accent}" stroke-width="2.4" stroke-linecap="round"/>
      </g>`).join('')}
    <g transform="translate(${mainX} ${cardY + 106})">
      <rect width="${mainW * 0.63}" height="${h - cardY - 146}" rx="12" fill="${light ? '#ffffff' : '#ffffff'}" fill-opacity="${light ? 0.78 : 0.045}" stroke="${light ? ink : '#ffffff'}" stroke-opacity="${light ? 0.08 : 0.08}"/>
      ${bar(16, 18, 110, 7, ink, 0.55)}
      ${bar(16, 34, 70, 5, muted, 0.3)}
      <path d="M16 ${h * 0.27} C ${mainW * 0.14} ${h * 0.16} ${mainW * 0.19} ${h * 0.3} ${mainW * 0.24} ${h * 0.22} S ${mainW * 0.34} ${h * 0.1} ${mainW * 0.4} ${h * 0.17} S ${mainW * 0.5} ${h * 0.08} ${mainW * 0.56} ${h * 0.14}" fill="none" stroke="${accent}" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M16 ${h * 0.27} C ${mainW * 0.14} ${h * 0.16} ${mainW * 0.19} ${h * 0.3} ${mainW * 0.24} ${h * 0.22} S ${mainW * 0.34} ${h * 0.1} ${mainW * 0.4} ${h * 0.17} S ${mainW * 0.5} ${h * 0.08} ${mainW * 0.56} ${h * 0.14} V ${h - cardY - 176} H 16 Z" fill="${accent}" fill-opacity="0.1"/>
      ${[0, 1, 2, 3].map((i) => bar(16 + i * (mainW * 0.14), 52, mainW * 0.08, 4, muted, 0.2)).join('')}
    </g>
    <g transform="translate(${mainX + mainW * 0.68} ${cardY + 106})">
      <rect width="${mainW * 0.32}" height="${h - cardY - 146}" rx="12" fill="${light ? '#ffffff' : '#ffffff'}" fill-opacity="${light ? 0.78 : 0.045}" stroke="${light ? ink : '#ffffff'}" stroke-opacity="${light ? 0.08 : 0.08}"/>
      <circle cx="${mainW * 0.16}" cy="${(h - cardY - 146) * 0.44}" r="${Math.min(48, mainW * 0.09)}" fill="none" stroke="${accent}" stroke-width="10" stroke-opacity="0.25"/>
      <circle cx="${mainW * 0.16}" cy="${(h - cardY - 146) * 0.44}" r="${Math.min(48, mainW * 0.09)}" fill="none" stroke="${accent}" stroke-width="10" stroke-dasharray="72 160" stroke-linecap="round" transform="rotate(-90 ${mainW * 0.16} ${(h - cardY - 146) * 0.44})"/>
      ${bar(mainW * 0.06, (h - cardY - 146) * 0.72, mainW * 0.2, 5, muted, 0.3)}
      ${bar(mainW * 0.06, (h - cardY - 146) * 0.79, mainW * 0.14, 5, muted, 0.22)}
    </g>
  `
}

function phoneFrame({ x, y, w, h, rotate = 0, variant = 'app', tone = 'violet' }) {
  const id = nextId('phone')
  const accent = tone === 'violet' ? '#9a7bff' : '#4f8cff'
  const content = variant === 'map' ? mapContent({ w, h, accent }) : appContent({ w, h, accent })
  return `
    <g transform="translate(${x} ${y}) rotate(${rotate})" filter="url(#shadow)">
      <rect width="${w}" height="${h}" rx="${Math.round(w * 0.16)}" fill="url(#metal)" stroke="#7c91b6" stroke-opacity="0.55" stroke-width="1.2"/>
      <rect x="7" y="10" width="${w - 14}" height="${h - 20}" rx="${Math.round(w * 0.13)}" fill="url(#screenAlt)"/>
      <clipPath id="${id}-clip"><rect x="7" y="10" width="${w - 14}" height="${h - 20}" rx="${Math.round(w * 0.13)}"/></clipPath>
      <g clip-path="url(#${id}-clip)">${content}</g>
      <rect x="${w * 0.37}" y="18" width="${w * 0.26}" height="7" rx="3.5" fill="#03060c"/>
      <rect x="${w - 4}" y="${h * 0.32}" width="2.4" height="${h * 0.09}" rx="1.2" fill="#4b5d7d"/>
      <rect x="1.6" y="${h * 0.3}" width="2.4" height="${h * 0.07}" rx="1.2" fill="#4b5d7d"/>
      <rect x="0.6" y="0.6" width="${w - 1.2}" height="${h - 1.2}" rx="${Math.round(w * 0.16)}" fill="none" stroke="#ffffff" stroke-opacity="0.18"/>
    </g>
  `
}

function appContent({ w, h, accent }) {
  return `
    <g transform="translate(20 54)">
      ${bar(0, 0, w * 0.28, 9, '#ffffff', 0.72, 4)}
      ${bar(0, 18, w * 0.4, 6, '#ffffff', 0.26)}
      <circle cx="${w - 48}" cy="10" r="14" fill="${accent}" fill-opacity="0.85"/>
      <rect x="0" y="48" width="${w - 40}" height="${h * 0.28}" rx="18" fill="url(#artDeep)"/>
      <circle cx="${(w - 40) * 0.76}" cy="${h * 0.08}" r="${w * 0.13}" fill="#ffffff" fill-opacity="0.2"/>
      ${bar(18, h * 0.2, (w - 40) * 0.5, 8, '#ffffff', 0.75, 4)}
      ${bar(18, h * 0.2 + 16, (w - 40) * 0.34, 5, '#ffffff', 0.35)}
      ${[0, 1, 2].map((i) => `
        <g transform="translate(0 ${h * 0.32 + i * 62})">
          <rect width="${w - 40}" height="50" rx="13" fill="#ffffff" fill-opacity="0.055" stroke="#ffffff" stroke-opacity="0.07"/>
          <circle cx="22" cy="25" r="12" fill="${accent}" fill-opacity="${0.85 - i * 0.18}"/>
          ${bar(44, 17, (w - 40) * 0.42, 6, '#ffffff', 0.5)}
          ${bar(44, 30, (w - 40) * 0.28, 4, '#ffffff', 0.22)}
          <circle cx="${w - 62}" cy="25" r="3" fill="#ffffff" fill-opacity="0.4"/>
        </g>`).join('')}
      <rect x="0" y="${h - 112}" width="${w - 40}" height="44" rx="22" fill="#070d19" stroke="#ffffff" stroke-opacity="0.08"/>
      <circle cx="${(w - 40) * 0.2}" cy="${h - 90}" r="5" fill="${accent}"/>
      <circle cx="${(w - 40) * 0.43}" cy="${h - 90}" r="4" fill="#ffffff" fill-opacity="0.28"/>
      <circle cx="${(w - 40) * 0.66}" cy="${h - 90}" r="4" fill="#ffffff" fill-opacity="0.28"/>
      <circle cx="${(w - 40) * 0.86}" cy="${h - 90}" r="4" fill="#ffffff" fill-opacity="0.28"/>
    </g>
  `
}

function mapContent({ w, h, accent }) {
  return `
    <g transform="translate(18 50)">
      ${bar(0, 0, w * 0.3, 9, '#ffffff', 0.72, 4)}
      ${bar(0, 18, w * 0.45, 6, '#ffffff', 0.28)}
      <rect x="0" y="44" width="${w - 36}" height="${h * 0.46}" rx="18" fill="#0a1424" stroke="#ffffff" stroke-opacity="0.08"/>
      <path d="M18 ${h * 0.18} C ${w * 0.18} ${h * 0.1} ${w * 0.26} ${h * 0.31} ${w * 0.4} ${h * 0.24} S ${w * 0.62} ${h * 0.12} ${w * 0.74} ${h * 0.2}" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-dasharray="8 8"/>
      <circle cx="${w * 0.2}" cy="${h * 0.18}" r="6" fill="${accent}"/>
      <circle cx="${w * 0.74}" cy="${h * 0.2}" r="8" fill="${accent}" fill-opacity="0.4"/>
      <circle cx="${w * 0.74}" cy="${h * 0.2}" r="3" fill="#ffffff"/>
      <path d="M0 0 H ${w - 36} V ${h * 0.46} H 0 Z" fill="url(#grid)"/>
      ${[0, 1, 2].map((i) => `
        <g transform="translate(0 ${h * 0.53 + i * 56})">
          <rect width="${w - 36}" height="44" rx="12" fill="#ffffff" fill-opacity="0.055" stroke="#ffffff" stroke-opacity="0.07"/>
          <rect x="14" y="12" width="22" height="20" rx="6" fill="${accent}" fill-opacity="${0.8 - i * 0.18}"/>
          ${bar(46, 14, (w - 36) * 0.42, 5, '#ffffff', 0.45)}
          ${bar(46, 25, (w - 36) * 0.26, 4, '#ffffff', 0.2)}
        </g>`).join('')}
    </g>
  `
}

function tabletFrame({ x, y, w, h, rotate = 0 }) {
  const id = nextId('tablet')
  return `
    <g transform="translate(${x} ${y}) rotate(${rotate})" filter="url(#shadow)">
      <rect width="${w}" height="${h}" rx="${Math.round(w * 0.055)}" fill="url(#metal)" stroke="#7c91b6" stroke-opacity="0.5" stroke-width="1.2"/>
      <rect x="10" y="12" width="${w - 20}" height="${h - 24}" rx="${Math.round(w * 0.04)}" fill="url(#screen)"/>
      <clipPath id="${id}-clip"><rect x="10" y="12" width="${w - 20}" height="${h - 24}" rx="${Math.round(w * 0.04)}"/></clipPath>
      <g clip-path="url(#${id}-clip)">
        <g transform="translate(34 40)">
          <circle cx="10" cy="10" r="9" fill="url(#accent)"/>
          ${bar(30, 7, 80, 6, '#ffffff', 0.5)}
          ${bar(w - 180, 7, 48, 6, '#ffffff', 0.22)}
          ${bar(w - 120, 7, 48, 6, '#ffffff', 0.22)}
          ${bar(0, 46, w * 0.3, 12, '#ffffff', 0.75, 4)}
          ${bar(0, 66, w * 0.22, 5, '#ffffff', 0.25)}
          ${[0, 1, 2, 3].map((i) => `
            <g transform="translate(${(i % 2) * (w * 0.42)} ${100 + Math.floor(i / 2) * (h * 0.32)})">
              <rect width="${w * 0.38}" height="${h * 0.26}" rx="14" fill="#ffffff" fill-opacity="0.055" stroke="#ffffff" stroke-opacity="0.08"/>
              <rect x="16" y="16" width="${w * 0.12}" height="${h * 0.09}" rx="8" fill="url(#art)" fill-opacity="${0.9 - i * 0.12}"/>
              ${bar(16, h * 0.17, w * 0.18, 5, '#ffffff', 0.42)}
              ${bar(16, h * 0.2, w * 0.12, 4, '#ffffff', 0.2)}
            </g>`).join('')}
        </g>
      </g>
      <rect x="0.6" y="0.6" width="${w - 1.2}" height="${h - 1.2}" rx="${Math.round(w * 0.055)}" fill="none" stroke="#ffffff" stroke-opacity="0.16"/>
    </g>
  `
}

function floatingChip({ x, y, w, h, rotate = 0, tone = 'blue', label = 'signal' }) {
  const accent = tone === 'violet' ? '#9a7bff' : '#5b9cff'
  return `
    <g transform="translate(${x} ${y}) rotate(${rotate})" filter="url(#softShadow)">
      <rect width="${w}" height="${h}" rx="${h / 2}" fill="#0b1424" fill-opacity="0.78" stroke="#ffffff" stroke-opacity="0.14"/>
      <rect x="10" y="${h / 2 - 8}" width="16" height="16" rx="5" fill="url(#accent)"/>
      ${bar(34, h / 2 - 8, w * 0.28, 5, '#ffffff', 0.4)}
      ${bar(34, h / 2 + 2, w * 0.42, 4, '#ffffff', 0.18)}
      <circle cx="${w - 14}" cy="${h / 2}" r="3" fill="${accent}"/>
    </g>
  `
}

function marketingContent() {
  return `
    ${stage({ violet: true })}
    <g transform="translate(120 220)">
      <rect width="330" height="210" rx="18" fill="url(#screen)" stroke="#ffffff" stroke-opacity="0.1" filter="url(#shadow)"/>
      <rect x="16" y="16" width="298" height="122" rx="12" fill="url(#artDeep)"/>
      <circle cx="250" cy="56" r="28" fill="#ffffff" fill-opacity="0.16"/>
      ${bar(16, 150, 150, 8, '#ffffff', 0.55)}
      ${bar(16, 168, 110, 5, '#ffffff', 0.25)}
      <rect x="270" y="150" width="40" height="40" rx="12" fill="url(#accent)"/>
    </g>
    <g transform="translate(760 170) rotate(5)">
      <rect width="300" height="196" rx="18" fill="#ffffff" fill-opacity="0.95" filter="url(#shadow)"/>
      <rect x="16" y="16" width="268" height="96" rx="12" fill="url(#art)"/>
      ${bar(16, 128, 170, 8, '#0a1222', 0.65)}
      ${bar(16, 146, 120, 5, '#0a1222', 0.25)}
      <circle cx="260" cy="140" r="12" fill="#3f7cff" fill-opacity="0.8"/>
    </g>
    <g transform="translate(440 250)">
      <path d="M90 0 H 310 L 270 78 H 130 Z" fill="url(#art)" fill-opacity="0.9"/>
      <path d="M130 92 H 270 L 238 158 H 162 Z" fill="url(#art)" fill-opacity="0.62"/>
      <path d="M162 172 H 238 L 214 230 H 186 Z" fill="url(#art)" fill-opacity="0.36"/>
      <path d="M200 244 V 360" stroke="#5b9cff" stroke-width="2" stroke-dasharray="6 8" stroke-opacity="0.7"/>
    </g>
    <g transform="translate(180 500)">
      <rect width="840" height="246" rx="20" fill="url(#screen)" stroke="#ffffff" stroke-opacity="0.1" filter="url(#shadow)"/>
      <rect x="24" y="24" width="792" height="198" rx="14" fill="#ffffff" fill-opacity="0.035"/>
      ${bar(48, 52, 120, 7, '#ffffff', 0.55)}
      ${bar(48, 68, 80, 5, '#ffffff', 0.22)}
      <path d="M48 190 C 150 170 180 210 260 160 S 400 118 470 150 S 610 80 700 110 S 770 78 816 92" fill="none" stroke="url(#accent)" stroke-width="4" stroke-linecap="round"/>
      <path d="M48 190 C 150 170 180 210 260 160 S 400 118 470 150 S 610 80 700 110 S 770 78 816 92 V 222 H 48 Z" fill="url(#accent)" fill-opacity="0.1"/>
      ${[0, 1, 2, 3, 4, 5].map((i) => bar(64 + i * 120, 202, 56, 6, '#ffffff', 0.18)).join('')}
    </g>
    <g transform="translate(240 160)">
      <circle cx="20" cy="20" r="18" fill="#0b1424" stroke="#5b9cff" stroke-opacity="0.5"/>
      <circle cx="20" cy="20" r="6" fill="#5b9cff"/>
      <path d="M38 20 H 110" stroke="#5b9cff" stroke-opacity="0.4" stroke-dasharray="4 6"/>
      <circle cx="118" cy="20" r="9" fill="#9a7bff" fill-opacity="0.7"/>
    </g>
    ${floatingChip({ x: 885, y: 410, w: 190, h: 54, rotate: -4, tone: 'violet' })}
    ${floatingChip({ x: 110, y: 610, w: 168, h: 48, rotate: 3, tone: 'blue' })}
  `
}

function serviceWeb() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img" aria-labelledby="title desc">
    <title id="title">Website and mobile layout concept</title>
    <desc id="desc">An abstract editorial website on a desktop browser and a matching mobile screen, floating in a dark blue studio with electric blue accents.</desc>
    ${commonDefs}
    ${stage()}
    ${browserFrame({ x: 85, y: 190, w: 760, h: 510, rotate: -3, light: true, tone: 'blue', content: 'website' })}
    ${phoneFrame({ x: 815, y: 300, w: 236, h: 494, rotate: 6, variant: 'app', tone: 'violet' })}
    ${floatingChip({ x: 76, y: 130, w: 214, h: 56, rotate: -4, tone: 'blue' })}
    ${floatingChip({ x: 880, y: 785, w: 196, h: 52, rotate: 3, tone: 'violet' })}
  </svg>`
}

function serviceApp() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img" aria-labelledby="title desc">
    <title id="title">Application device concept</title>
    <desc id="desc">A smartphone and tablet showing abstract application interface blocks, lit by violet and electric blue light in a dark studio.</desc>
    ${commonDefs}
    ${stage({ violet: true })}
    ${tabletFrame({ x: 505, y: 205, w: 550, h: 430, rotate: 4 })}
    ${phoneFrame({ x: 225, y: 250, w: 300, h: 612, rotate: -6, variant: 'app', tone: 'violet' })}
    ${floatingChip({ x: 795, y: 690, w: 218, h: 54, rotate: -3, tone: 'blue' })}
    ${floatingChip({ x: 110, y: 145, w: 210, h: 54, rotate: 4, tone: 'violet' })}
  </svg>`
}

function serviceSaas() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img" aria-labelledby="title desc">
    <title id="title">SaaS analytics dashboard concept</title>
    <desc id="desc">An abstract analytics dashboard with chart shapes, data cards and navigation blocks on a dark navy and electric blue screen.</desc>
    ${commonDefs}
    ${stage()}
    ${browserFrame({ x: 105, y: 175, w: 990, h: 575, rotate: -2, light: false, tone: 'blue', content: 'dashboard' })}
    ${floatingChip({ x: 820, y: 108, w: 220, h: 56, rotate: 3, tone: 'violet' })}
    ${floatingChip({ x: 80, y: 720, w: 210, h: 52, rotate: -3, tone: 'blue' })}
  </svg>`
}

function workWeb() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img" aria-labelledby="title desc">
    <title id="title">Editorial website concept</title>
    <desc id="desc">An editorial website concept on a floating desktop browser, with an oversized abstract feature panel and a set of content cards.</desc>
    ${commonDefs}
    ${stage()}
    ${browserFrame({ x: 130, y: 180, w: 830, h: 570, rotate: 2, light: true, tone: 'blue', content: 'editorial' })}
    <g transform="translate(860 420) rotate(5)" filter="url(#shadow)">
      <rect width="235" height="300" rx="20" fill="#0c1426" stroke="#ffffff" stroke-opacity="0.13"/>
      <rect x="16" y="16" width="203" height="170" rx="14" fill="url(#art)"/>
      <circle cx="168" cy="74" r="34" fill="#ffffff" fill-opacity="0.22"/>
      ${bar(16, 206, 130, 9, '#ffffff', 0.6)}
      ${bar(16, 226, 90, 6, '#ffffff', 0.25)}
      ${bar(16, 250, 160, 5, '#ffffff', 0.16)}
    </g>
    ${floatingChip({ x: 78, y: 770, w: 228, h: 54, rotate: -2, tone: 'violet' })}
  </svg>`
}

function workApp() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img" aria-labelledby="title desc">
    <title id="title">Mobile app concept</title>
    <desc id="desc">A mobile app concept on two floating phones, with an abstract map route and a list of content cards in violet and blue light.</desc>
    ${commonDefs}
    ${stage({ violet: true })}
    ${phoneFrame({ x: 430, y: 170, w: 300, h: 612, rotate: 3, variant: 'map', tone: 'violet' })}
    ${phoneFrame({ x: 775, y: 300, w: 220, h: 452, rotate: -6, variant: 'app', tone: 'blue' })}
    ${floatingChip({ x: 120, y: 650, w: 220, h: 54, rotate: -3, tone: 'violet' })}
    ${floatingChip({ x: 835, y: 118, w: 220, h: 54, rotate: 4, tone: 'blue' })}
  </svg>`
}

function workSaas() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img" aria-labelledby="title desc">
    <title id="title">SaaS workspace concept</title>
    <desc id="desc">A SaaS analytics workspace on a large floating screen, with sidebar navigation, abstract charts and data rows in deep navy and electric blue.</desc>
    ${commonDefs}
    ${stage()}
    ${browserFrame({ x: 95, y: 190, w: 1010, h: 560, rotate: 1, light: false, tone: 'violet', content: 'dashboard' })}
    <g transform="translate(760 720)" filter="url(#softShadow)">
      <rect width="320" height="92" rx="16" fill="#0b1424" fill-opacity="0.92" stroke="#ffffff" stroke-opacity="0.12"/>
      <circle cx="34" cy="46" r="16" fill="url(#accent)"/>
      ${bar(62, 32, 150, 8, '#ffffff', 0.55)}
      ${bar(62, 50, 110, 5, '#ffffff', 0.2)}
      ${bar(258, 38, 34, 6, '#ffffff', 0.24)}
      ${bar(258, 52, 24, 6, '#ffffff', 0.16)}
    </g>
  </svg>`
}

function ogCover() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
    ${commonDefs}
    <rect width="1200" height="630" fill="url(#bg)"/>
    <ellipse cx="980" cy="110" rx="440" ry="260" fill="url(#glowViolet)" filter="url(#blur48)"/>
    <ellipse cx="180" cy="570" rx="420" ry="250" fill="url(#glowBlue)" filter="url(#blur48)"/>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <rect width="1200" height="630" filter="url(#grain)" opacity="0.55"/>
    <g transform="translate(74 88)">
      <rect width="52" height="52" rx="15" fill="#0b1424" stroke="#ffffff" stroke-opacity="0.16"/>
      <path d="M16 16h20v12c0 6-4 8-10 8-5 0-9-3-10-8" fill="none" stroke="url(#accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <text x="74" y="270" fill="#f5f7ff" font-family="Arial, Helvetica, sans-serif" font-size="132" font-weight="700" letter-spacing="14">JEPKET</text>
    <text x="78" y="336" fill="#aab7d0" font-family="Arial, Helvetica, sans-serif" font-size="28" letter-spacing="1">Digital products, designed to move business forward.</text>
    <text x="78" y="404" fill="#6f86ad" font-family="Arial, Helvetica, sans-serif" font-size="20" letter-spacing="3">WEB  ·  APPLICATIONS  ·  SAAS  ·  DIGITAL MARKETING</text>
    <g transform="translate(764 250)" filter="url(#shadow)">
      <rect width="350" height="230" rx="22" fill="url(#screen)" stroke="#ffffff" stroke-opacity="0.15"/>
      <rect x="22" y="22" width="150" height="12" rx="6" fill="#ffffff" fill-opacity="0.8"/>
      <rect x="22" y="44" width="100" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.28"/>
      <rect x="22" y="76" width="306" height="92" rx="14" fill="url(#art)"/>
      <circle cx="280" cy="112" r="26" fill="#ffffff" fill-opacity="0.2"/>
      <rect x="22" y="184" width="94" height="24" rx="12" fill="#3f7cff"/>
      <rect x="128" y="184" width="80" height="24" rx="12" fill="#ffffff" fill-opacity="0.08"/>
    </g>
    <g transform="translate(948 92) rotate(5)" filter="url(#softShadow)">
      <rect width="180" height="130" rx="16" fill="#0b1424" stroke="#ffffff" stroke-opacity="0.12"/>
      <circle cx="30" cy="30" r="10" fill="url(#accent)"/>
      <rect x="50" y="24" width="86" height="7" rx="3.5" fill="#ffffff" fill-opacity="0.4"/>
      <path d="M20 98 C 58 72 78 106 110 80 S 146 62 160 70" fill="none" stroke="#5b9cff" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`
}

async function main() {
  await mkdir(SOURCE_DIR, { recursive: true })
  await mkdir(IMAGE_DIR, { recursive: true })

  const assets = [
    ['service-web', serviceWeb()],
    ['service-app', serviceApp()],
    ['service-saas', serviceSaas()],
    ['service-marketing', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900" role="img" aria-labelledby="title desc">
      <title id="title">Digital marketing concept</title>
      <desc id="desc">An abstract campaign composition with floating content cards, a funnel and a rising chart in violet and electric blue light.</desc>
      ${commonDefs}
      ${marketingContent()}
    </svg>`],
    ['work-web', workWeb()],
    ['work-app', workApp()],
    ['work-saas', workSaas()],
  ]

  for (const [name, svg] of assets) {
    const sourcePath = path.join(SOURCE_DIR, `${name}.svg`)
    await writeFile(sourcePath, svg.trim(), 'utf8')
    await sharp(Buffer.from(svg))
      .resize(1200, 900, { fit: 'cover' })
      .webp({ quality: 84 })
      .toFile(path.join(IMAGE_DIR, `${name}.webp`))
    console.log(`wrote ${name}`)
  }

  const og = ogCover()
  await writeFile(path.join(SOURCE_DIR, 'og-cover.svg'), og.trim(), 'utf8')
  await sharp(Buffer.from(og)).jpeg({ quality: 90 }).toFile(path.join(ROOT, 'public', 'og-cover.jpg'))
  console.log('wrote og-cover')
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
