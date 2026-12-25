<script setup lang="ts">
/** App-style bottom navigation for phones and tablets, with a "More" bottom sheet. */
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  House, CirclePlay, Network, ChartColumn, Activity, LayoutGrid, Map, CircleHelp, Download,
  Scale, Lightbulb, Sprout, Github, Search, Sun, Moon,
} from 'lucide-vue-next'
import { useActiveSection, useThemeToggle, scrollToId } from '@/composables/useNav'
import { useThemeStore } from '@/stores/theme'
import { useCommandPaletteStore } from '@/stores/commandPalette'
import { repo } from '@/content/project'
import { lang, t, toggleLang } from '@/i18n'

const route = useRoute()
const router = useRouter()
const theme = useThemeStore()
const palette = useCommandPaletteStore()
const toggleTheme = useThemeToggle()
const { active } = useActiveSection()

const tabs = [
  { id: 'hero', key: '', label: () => t('Home', 'হোম'), icon: House },
  { id: 'film', key: 'film', label: () => t('Steps', 'ধাপ'), icon: CirclePlay },
  { id: 'memory', key: 'memory', label: () => t('Memory', 'মেমোরি'), icon: Network },
  { id: 'results', key: 'results', label: () => t('Results', 'ফলাফল'), icon: ChartColumn },
]
const more = [
  { label: () => t('Demo', 'ডেমো'), icon: Activity, path: '/', hash: 'progress' },
  { label: () => t('Roadmap', 'রোডম্যাপ'), icon: Map, path: '/', hash: 'roadmap' },
  { label: () => t('Compare', 'তুলনা'), icon: Scale, path: '/', hash: 'compare' },
  { label: () => t('Use cases', 'ব্যবহার'), icon: Lightbulb, path: '/', hash: 'usecases' },
  { label: () => t('Get it', 'নিন'), icon: Download, path: '/', hash: 'get' },
  { label: () => t('FAQ', 'প্রশ্নোত্তর'), icon: CircleHelp, path: '/', hash: 'faq' },
  { label: () => t('Team', 'টিম'), icon: Sprout, path: '/', hash: 'team' },
]

// The live demo sits right above the results, so both light up the Results tab.
const alias: Record<string, string> = { progress: 'results' }
const current = computed(() => {
  const key = alias[active.value] ?? active.value
  return tabs.some((t) => t.key === key) ? key : 'more'
})

const open = ref(false)
const sheet = ref<HTMLElement | null>(null)
const moreButton = ref<HTMLButtonElement | null>(null)
const drag = ref(0)
let startY: number | null = null

/* ── The liquid lens: it follows the current tab, a tap, or a dragging finger. ── */
const MORE = tabs.length
const bar = ref<HTMLElement | null>(null)
const pinned = ref<string | null>(null) // tapped tab, held while the page scrolls to it
const dragAt = ref<number | null>(null) // position between tabs while dragging
const moving = ref(false)
const compact = ref(false)

const index = computed(() => {
  if (open.value) return MORE
  const i = tabs.findIndex((t) => t.key === (pinned.value ?? current.value))
  return i < 0 ? MORE : i
})
const lensAt = computed(() => dragAt.value ?? index.value)
const lit = computed(() => Math.round(lensAt.value))

let settleTimer = 0
let moveTimer = 0
let lastY = 0
let pointer = -1
let startX = 0
let swallowClick = false

const tick = () => navigator.vibrate?.(8) // Android only; ignored elsewhere

function settle(ms: number) {
  clearTimeout(settleTimer)
  settleTimer = window.setTimeout(() => (pinned.value = null), ms)
}
function press(t: (typeof tabs)[number]) {
  pinned.value = t.key
  settle(900)
  tick()
  scrollToId(t.id)
}
function select(i: number) {
  const t = tabs[i]
  if (!t) {
    open.value = true
    return
  }
  router.push({ path: '/', hash: t.id === 'hero' ? '' : `#${t.id}` })
  press(t)
}

function onPointerDown(e: PointerEvent) {
  if (e.button !== 0) return
  pointer = e.pointerId
  startX = e.clientX
}
function onPointerMove(e: PointerEvent) {
  if (e.pointerId !== pointer || !bar.value) return
  if (dragAt.value === null) {
    if (Math.abs(e.clientX - startX) < 8) return
    bar.value.setPointerCapture(pointer)
  }
  const box = bar.value.getBoundingClientRect()
  const width = (box.width - 10) / (MORE + 1)
  const next = Math.min(MORE, Math.max(0, (e.clientX - box.left - 5) / width - 0.5))
  if (Math.round(next) !== lit.value) tick()
  dragAt.value = next
}
function onPointerUp(e: PointerEvent) {
  if (e.pointerId !== pointer) return
  pointer = -1
  if (dragAt.value === null) return // a plain tap: the link or button handles it
  const i = Math.round(dragAt.value)
  dragAt.value = null
  swallowClick = true
  setTimeout(() => (swallowClick = false), 300)
  select(i)
}
function onPointerCancel() {
  pointer = -1
  dragAt.value = null
}
function onClickCapture(e: MouseEvent) {
  if (!swallowClick) return
  e.preventDefault()
  e.stopPropagation()
}

/* Scrolling down folds the labels away; scrolling up brings them back. */
function onScroll() {
  const y = window.scrollY
  const atEnd = y + window.innerHeight > document.documentElement.scrollHeight - 80
  if (pinned.value !== null) settle(160)
  else if (y < 120 || atEnd) compact.value = false
  else if (Math.abs(y - lastY) > 4) compact.value = y > lastY
  lastY = y
}

watch(index, () => {
  moving.value = true
  clearTimeout(moveTimer)
  moveTimer = window.setTimeout(() => (moving.value = false), 240)
})
onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))

function close() {
  open.value = false
}
function pick(id: string) {
  close()
  // Wait for the page to be scrollable again before moving.
  nextTick(() => scrollToId(id))
}
function search() {
  close()
  palette.openPalette()
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
  if (e.key !== 'Tab' || !sheet.value) return
  // Keep focus inside the sheet while it is open.
  const items = sheet.value.querySelectorAll<HTMLElement>('a, button')
  const first = items[0]
  const last = items[items.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last?.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first?.focus()
  }
}

/* Swipe the sheet down to dismiss it. */
function onTouchStart(e: TouchEvent) {
  startY = sheet.value?.scrollTop === 0 ? e.touches[0]!.clientY : null
}
function onTouchMove(e: TouchEvent) {
  if (startY !== null) drag.value = Math.max(0, e.touches[0]!.clientY - startY)
}
function onTouchEnd() {
  if (drag.value > 80) close()
  drag.value = 0
  startY = null
}

watch(open, async (isOpen) => {
  document.documentElement.style.overflow = isOpen ? 'hidden' : ''
  if (isOpen) {
    window.addEventListener('keydown', onKey)
    await nextTick()
    sheet.value?.focus()
  } else {
    window.removeEventListener('keydown', onKey)
    moreButton.value?.focus({ preventScroll: true })
  }
})
watch(() => route.fullPath, close)
onUnmounted(() => {
  clearTimeout(settleTimer)
  clearTimeout(moveTimer)
  window.removeEventListener('scroll', onScroll)
  document.documentElement.style.overflow = ''
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <nav
    ref="bar" class="tabbar glass" aria-label="Sections"
    :class="{ compact: compact && !open, moving, dragging: dragAt !== null }" :style="{ '--i': lensAt }"
    @pointerdown="onPointerDown" @pointermove="onPointerMove" @pointerup="onPointerUp" @pointercancel="onPointerCancel"
    @click.capture="onClickCapture"
  >
    <span class="lens" aria-hidden="true" />
    <RouterLink
      v-for="(t, i) in tabs" :key="t.id" class="tab" :class="{ on: lit === i }" draggable="false"
      :to="{ path: '/', hash: t.id === 'hero' ? '' : `#${t.id}` }"
      :aria-current="index === i ? 'true' : undefined" @click="press(t)"
    >
      <component :is="t.icon" :size="22" :stroke-width="lit === i ? 2.1 : 1.7" aria-hidden="true" />
      <span class="lbl">{{ t.label() }}</span>
    </RouterLink>
    <button ref="moreButton" class="tab" :class="{ on: lit === MORE }" aria-haspopup="dialog" :aria-expanded="open" @click="open = !open; tick()">
      <LayoutGrid :size="22" :stroke-width="lit === MORE ? 2.1 : 1.7" aria-hidden="true" />
      <span class="lbl">{{ t('More', 'আরও') }}</span>
    </button>
  </nav>

  <Teleport to="body">
    <Transition name="sheet">
      <div v-if="open" class="scrim" @click.self="close">
        <div
          ref="sheet" class="sheet" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1"
          :style="drag ? { transform: `translateY(${drag}px)`, transition: 'none' } : undefined"
          @touchstart.passive="onTouchStart" @touchmove.passive="onTouchMove" @touchend="onTouchEnd"
        >
          <i class="grip" aria-hidden="true" />
          <div class="grid">
            <RouterLink v-for="m in more" :key="m.hash" :to="{ path: m.path, hash: m.hash ? `#${m.hash}` : '' }" @click="m.hash ? pick(m.hash) : close()">
              <span class="ic"><component :is="m.icon" :size="22" :stroke-width="1.6" /></span>{{ m.label() }}
            </RouterLink>
            <a :href="repo" target="_blank" rel="noopener noreferrer" @click="close">
              <span class="ic"><Github :size="22" :stroke-width="1.6" /></span>GitHub
            </a>
          </div>
          <div class="row">
            <button @click="toggleLang"><span class="lg" aria-hidden="true">{{ lang === 'bn' ? 'EN' : 'বাং' }}</span>{{ lang === 'bn' ? 'English' : 'বাংলা' }}</button>
            <button @click="search"><Search :size="18" />{{ t('Search', 'খুঁজুন') }}</button>
            <button @click="toggleTheme">
              <Sun v-if="theme.resolvedTheme === 'dark'" :size="18" /><Moon v-else :size="18" />
              {{ theme.resolvedTheme === 'dark' ? t('Light theme', 'লাইট থিম') : t('Dark theme', 'ডার্ক থিম') }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.tabbar { display: none; }
@media (max-width: 1080px) {
  .tabbar {
    display: grid; grid-template-columns: repeat(5, minmax(0, 1fr));
    position: fixed; z-index: 70; left: 50%; translate: -50% 0; bottom: calc(8px + env(safe-area-inset-bottom));
    width: min(500px, calc(100% - 20px - env(safe-area-inset-left) - env(safe-area-inset-right)));
    height: 64px; padding: 5px; border: 0; border-radius: 999px;
    user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; touch-action: none;
    /* Liquid glass: thin tint, rich blur, light caught along the rim. */
    background:
      linear-gradient(180deg, rgb(255 255 255 / 0.5), rgb(255 255 255 / 0.08) 45%, rgb(255 255 255 / 0.24)),
      color-mix(in srgb, var(--color-paper-3) 58%, transparent);
    -webkit-backdrop-filter: blur(18px) saturate(210%);
    backdrop-filter: blur(18px) saturate(210%);
    box-shadow:
      inset 0 1px 1px rgb(255 255 255 / 0.9), inset 0 -2px 5px rgb(255 255 255 / 0.4), inset 0 0 14px rgb(255 255 255 / 0.2),
      0 0 0 0.5px rgb(var(--shade) / 0.12), 0 16px 36px -12px rgb(var(--shade) / 0.42);
    transition: height 320ms var(--ease-out);
  }
  [data-theme='dark'] .tabbar {
    background:
      linear-gradient(180deg, rgb(255 236 210 / 0.14), rgb(255 236 210 / 0.02) 45%, rgb(255 236 210 / 0.08)),
      color-mix(in srgb, var(--color-paper-3) 60%, transparent);
    box-shadow:
      inset 0 1px 1px rgb(255 226 190 / 0.36), inset 0 -2px 5px rgb(255 226 190 / 0.1), inset 0 0 14px rgb(255 226 190 / 0.06),
      0 0 0 0.5px rgb(0 0 0 / 0.5), 0 18px 40px -12px rgb(0 0 0 / 0.75);
  }
}

.lens {
  position: absolute; top: 5px; bottom: 5px; left: 5px; width: calc((100% - 10px) / 5); translate: calc(var(--i) * 100%) 0;
  border-radius: 999px; pointer-events: none;
  background: linear-gradient(180deg, rgb(255 255 255 / 0.92), rgb(255 255 255 / 0.55));
  box-shadow: inset 0 1px 1px #fff, inset 0 -3px 7px rgb(255 255 255 / 0.7), 0 0 0 0.5px rgb(var(--shade) / 0.1), 0 6px 16px -6px rgb(var(--shade) / 0.36);
  transition: translate 520ms cubic-bezier(0.3, 1.35, 0.5, 1), scale 260ms var(--ease-out);
}
[data-theme='dark'] .lens {
  background: linear-gradient(180deg, rgb(255 240 220 / 0.2), rgb(255 240 220 / 0.09));
  box-shadow: inset 0 1px 1px rgb(255 230 200 / 0.45), inset 0 -3px 7px rgb(255 230 200 / 0.12), 0 6px 16px -6px rgb(0 0 0 / 0.6);
}
/* In motion it stretches like a drop; held, it swells and splits the light at its edges. */
.moving .lens { scale: 1.1 0.92; }
.dragging .lens {
  scale: 1.14 1.08; transition: scale 200ms var(--ease-out);
  box-shadow: inset 0 1px 1px rgb(255 255 255 / 0.8), inset 6px 0 10px -5px var(--prism-a), inset -6px 0 10px -5px var(--prism-b), 0 10px 22px -8px rgb(var(--shade) / 0.5);
}

.tab { position: relative; z-index: 1; min-width: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; padding: 0; border: 0; border-radius: 999px; background: none; color: var(--color-ink-2); font: 500 0.6875rem/1.2 var(--font-display); text-decoration: none; cursor: pointer; touch-action: none; transition: color 200ms var(--ease-out); }
.tab svg { flex: none; transition: scale 260ms cubic-bezier(0.34, 1.56, 0.64, 1); }
.tab.on { color: var(--color-accent); font-weight: 600; }
.tab.on svg { scale: 1.08; }
.tab:active svg { scale: 0.88; }
.lbl { max-height: 14px; overflow: hidden; white-space: nowrap; transition: max-height 320ms var(--ease-out), opacity 200ms var(--ease-out); }

/* Folded while reading: shorter, icons only. The tabs stay where they were. */
.compact { height: 56px; }
.compact .tab { gap: 0; }
.compact .lbl { max-height: 0; opacity: 0; }

@media (max-width: 1080px) and (max-height: 500px) {
  .tabbar, .tabbar.compact { height: 50px; bottom: calc(6px + env(safe-area-inset-bottom)); }
  .tab, .compact .tab { flex-direction: row; gap: 5px; }
  .compact .lbl { max-height: 14px; opacity: 1; }
}
@media (max-width: 1080px) and (prefers-reduced-transparency: reduce) {
  .tabbar, [data-theme='dark'] .tabbar { background: var(--color-paper-3); -webkit-backdrop-filter: none; backdrop-filter: none; }
}
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .tabbar, [data-theme='dark'] .tabbar { background: var(--color-paper-3); }
}

.scrim { position: fixed; inset: 0; z-index: 90; display: flex; align-items: flex-end; justify-content: center; background: var(--scrim); }
.sheet { width: min(560px, 100%); max-height: 85dvh; overflow-y: auto; overscroll-behavior: contain; padding: 8px 16px calc(20px + env(safe-area-inset-bottom)); border-radius: 28px 28px 0 0; background: var(--color-paper-3); border-top: 1px solid var(--color-rule-2); box-shadow: var(--shadow-lg); outline: none; transition: transform 320ms var(--ease-out); }
.grip { display: block; width: 40px; height: 5px; margin: 4px auto 16px; border-radius: 3px; background: var(--color-rule-2); }
.grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px 4px; }
.grid a { display: grid; justify-items: center; gap: 8px; min-height: 80px; align-content: start; color: var(--color-ink); font-size: var(--text-xs); font-weight: 500; text-align: center; text-decoration: none; }
.grid .ic { display: grid; place-items: center; width: 56px; height: 56px; border-radius: 18px; background: var(--color-accent-soft); color: var(--color-accent); transition: transform var(--dur-micro) var(--ease-out); }
.grid a:active .ic { transform: scale(0.9); }
.row { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 20px; }
.row .lg { font: 600 0.75rem var(--font-display); color: var(--color-accent); }
.row button { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; border-radius: 14px; border: 1px solid var(--color-rule-2); background: var(--color-paper); color: var(--color-ink); font: 500 var(--text-sm) var(--font-display); cursor: pointer; }

.sheet-enter-active, .sheet-leave-active { transition: background-color 260ms var(--ease-out); }
.sheet-enter-active .sheet, .sheet-leave-active .sheet { transition: transform 320ms var(--ease-out); }
.sheet-enter-from, .sheet-leave-to { background-color: transparent; }
.sheet-enter-from .sheet, .sheet-leave-to .sheet { transform: translateY(100%); }
</style>
