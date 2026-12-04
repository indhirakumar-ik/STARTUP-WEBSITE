import { useEffect, type RefObject } from 'react'

/**
 * Drifts the blurred hero backdrop while the page scrolls.
 * Only a transform is written, and only on wide screens without reduced motion.
 */
export function useHeroParallax(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const node = ref.current
    if (!node) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const wide = window.matchMedia('(min-width: 900px)')
    let frame = 0

    const apply = () => {
      frame = 0

      if (reduced.matches || !wide.matches) {
        node.style.transform = ''
        return
      }

      const shift = Math.min(72, Math.max(0, window.scrollY * 0.1))
      node.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(1.08)`
    }

    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    reduced.addEventListener('change', schedule)
    wide.addEventListener('change', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      reduced.removeEventListener('change', schedule)
      wide.removeEventListener('change', schedule)
    }
  }, [ref])
}
