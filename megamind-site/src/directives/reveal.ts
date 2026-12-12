import type { Directive } from 'vue'

let io: IntersectionObserver | null = null
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function observer() {
  io ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue
        const el = e.target as HTMLElement
        el.classList.add('is-in')
        io?.unobserve(el)
        // Drop the reveal styles afterwards so hover transforms work again.
        setTimeout(() => el.classList.remove('reveal'), 900 + Number(el.dataset.delay ?? 0))
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -5% 0px' },
  )
  return io
}

/** v-reveal or v-reveal="120" (delay in ms) */
export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, { value }) {
    if (reduced() || !('IntersectionObserver' in window)) {
      el.classList.add('is-in')
      return
    }
    el.classList.add('reveal')
    el.dataset.delay = String(value ?? 0)
    el.style.setProperty('--reveal-delay', `${value ?? 0}ms`)
    observer().observe(el)
  },
  unmounted(el) {
    io?.unobserve(el)
  },
}
