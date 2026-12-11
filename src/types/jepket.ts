export interface NavLink {
  label: string
  href: string
}

export interface Service {
  id: string
  index: string
  title: string
  description: string
  bullets: string[]
  image: string
  alt: string
  tone: 'blue' | 'violet'
}

export interface WorkItem {
  id: string
  title: string
  category: string
  summary: string
  description: string
  explores: string[]
  tags: string[]
  image: string
  alt: string
  layout: 'wide' | 'narrow' | 'full'
}

export interface ProcessStep {
  id: string
  number: string
  title: string
  description: string
  points: string[]
  visual: 'discover' | 'design' | 'build' | 'launch'
}

export interface Principle {
  number: string
  title: string
  description: string
}

export interface LegalSection {
  heading: string
  body: string[]
}

export interface LegalPageContent {
  title: string
  intro: string
  sections: LegalSection[]
}
