const base = import.meta.env.BASE_URL

export function withBase(path = ''): string {
  return `${base}${path.replace(/^\//, '')}`
}

export function mailtoHref(email: string, subject: string): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`
}
