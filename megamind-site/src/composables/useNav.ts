import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useThemeStore } from '@/stores/theme'

// Every home section, in page order, mapped to the nav item it belongs to.
const sections: [string, string][] = [
  ['hero', ''], ['film', 'film'], ['why', 'film'], ['memory', 'memory'], ['system', 'memory'],
  ['progress', 'progress'], ['results', 'results'], ['compare', 'results'], ['usecases', 'progress'],
  ['roadmap', 'roadmap'], ['get', 'get'], ['faq', 'faq'], ['contact', 'contact'],
]

/** Which part of the site is on screen, shared by the header and the mobile tab bar. */
export function useActiveSection() {
  const route = useRoute()
  const active = ref('')
  const progress = ref(0)

  function update() {
    const max = document.documentElement.scrollHeight - window.innerHeight
    progress.value = max > 0 ? window.scrollY / max : 0
    if (route.path === '/architecture') {
      active.value = 'arch'
      return
    }
    let found = ''
    for (const [id, item] of sections) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= 160) found = item
    }
    active.value = found
  }

  watch(() => route.path, () => nextTick(update))
  onMounted(() => {
    window.addEventListener('scroll', update, { passive: true })
    update()
  })
  onUnmounted(() => window.removeEventListener('scroll', update))

  return { active, progress }
}

/** Scroll to a section already on the page. Otherwise the router link handles it. */
export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

/** Light and dark switch that spreads from the point that was pressed. */
export function useThemeToggle() {
  const theme = useThemeStore()
  return (e: MouseEvent) => {
    const next = theme.resolvedTheme === 'dark' ? 'light' : 'dark'
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }
    if (!doc.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      theme.setTheme(next)
      return
    }
    const { clientX: x, clientY: y } = e
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
    doc.startViewTransition(() => theme.setTheme(next)).ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      )
    })
  }
}
