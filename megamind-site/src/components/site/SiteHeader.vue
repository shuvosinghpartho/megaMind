<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Sun, Moon, Menu, X, Command } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'
import { useCommandPaletteStore } from '@/stores/commandPalette'
import { useDownloadModalStore } from '@/stores/downloadModal'
import { useScrollSections } from '@/composables/useScrollSections'

const theme = useThemeStore()
const palette = useCommandPaletteStore()
const download = useDownloadModalStore()

const links = [
  { id: 'how', label: 'How it works' },
  { id: 'features', label: 'Features' },
  { id: 'results', label: 'Results' },
  { id: 'usecases', label: 'Use cases' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'faq', label: 'FAQ' },
]

const { activeSection } = useScrollSections(['hero', ...links.map((l) => l.id), 'contact'])

const open = ref(false)
const scrolled = ref(false)
const progress = ref(0)
const onScroll = () => {
  scrolled.value = window.scrollY > 12
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? window.scrollY / max : 0
}
const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') open.value = false }
onMounted(() => { window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('keydown', onKey); onScroll() })
onUnmounted(() => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) })

function toggleTheme(e: MouseEvent) {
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
</script>

<template>
  <header class="hdr" :class="{ scrolled }">
    <div class="wrap hdr-in">
      <a href="/#hero" class="brand" aria-label="MEGAMIND home">
        <span class="logo" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="5" r="2.2" /><circle cx="5" cy="18" r="2.2" /><circle cx="19" cy="18" r="2.2" />
            <path d="M12 7.2v4.3M12 11.5 6.2 16.2M12 11.5l5.8 4.7" />
          </svg>
        </span>
        <span class="brand-name">MEGAMIND</span>
      </a>

      <nav class="nav" aria-label="Main">
        <a v-for="l in links" :key="l.id" :href="`/#${l.id}`" :class="{ on: activeSection === l.id }">{{ l.label }}</a>
      </nav>

      <div class="actions">
        <button class="icon-btn kbd" aria-label="Open command palette" @click="palette.openPalette()">
          <Command :size="16" :stroke-width="1.5" /><span class="font-mono">K</span>
        </button>
        <button class="icon-btn" :aria-label="`Switch to ${theme.resolvedTheme === 'dark' ? 'light' : 'dark'} theme`" @click="toggleTheme">
          <Sun v-if="theme.resolvedTheme === 'dark'" :size="18" :stroke-width="1.5" />
          <Moon v-else :size="18" :stroke-width="1.5" />
        </button>
        <button class="btn btn--primary cta" @click="download.openModal()">Get MEGAMIND</button>
        <button class="icon-btn burger" :aria-label="open ? 'Close menu' : 'Open menu'" :aria-expanded="open" @click="open = !open">
          <X v-if="open" :size="20" /><Menu v-else :size="20" />
        </button>
      </div>
    </div>

    <span class="progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }" />

    <Transition name="drop">
      <div v-if="open" class="drawer wrap">
        <a v-for="l in links" :key="l.id" :href="`/#${l.id}`" @click="open = false">{{ l.label }}</a>
        <button class="btn btn--primary" @click="open = false; download.openModal()">Get MEGAMIND</button>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.progress { position: absolute; left: 0; bottom: -1px; width: 100%; height: 2px; background: linear-gradient(90deg, var(--color-accent), var(--color-ember)); transform-origin: left; }
.hdr { position: sticky; top: 0; z-index: 50; background: color-mix(in srgb, var(--color-paper) 86%, transparent); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid transparent; transition: border-color var(--dur-normal) var(--ease-out); }
.hdr.scrolled { border-bottom-color: var(--color-rule); }
.hdr-in { display: flex; align-items: center; gap: 24px; height: 64px; }
.brand { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; color: var(--color-ink); }
.logo { display: grid; place-items: center; color: var(--color-accent); }
.logo svg { width: 20px; height: 20px; }
.brand-name { font-weight: 600; font-size: 1.0625rem; }
.nav { display: flex; gap: 4px; margin-inline: auto; }
.nav a { padding: 8px 12px; border-radius: var(--radius-sm); color: var(--color-muted); text-decoration: none; font-size: var(--text-sm); line-height: 1; }
.nav a:hover { color: var(--color-ink); }
.nav a.on { color: var(--color-ink); background: var(--color-paper-2); }
.actions { display: flex; align-items: center; gap: 8px; }
.icon-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 4px;
  min-width: 36px; height: 36px; padding: 0 8px; border-radius: var(--radius-sm);
  border: 1px solid transparent; background: transparent; color: var(--color-muted); cursor: pointer; font-size: var(--text-xs);
}
.icon-btn:hover { background: var(--color-paper-2); color: var(--color-ink); }
.cta { height: 36px; }
.burger { display: none; }
.drawer { display: flex; flex-direction: column; padding-block: 8px 20px; background: var(--color-paper); border-bottom: 1px solid var(--color-rule); }
.drawer a { padding: 16px 0; color: var(--color-ink); text-decoration: none; font-weight: 500; border-bottom: 1px solid var(--color-rule); }
.drawer .btn { margin-top: 16px; }
.drop-enter-active, .drop-leave-active { transition: opacity var(--dur-normal) var(--ease-out), transform var(--dur-normal) var(--ease-out); }
.drop-enter-from, .drop-leave-to { opacity: 0; transform: translateY(-8px); }
@media (max-width: 980px) { .nav, .kbd { display: none; } .burger { display: inline-flex; } .actions { margin-left: auto; } }
@media (max-width: 480px) { .cta { display: none; } }
</style>
