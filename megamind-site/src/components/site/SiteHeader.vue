<script setup lang="ts">
import { ref, nextTick, watch, onMounted, onUnmounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { Sun, Moon, Command, ChevronLeft, Search } from 'lucide-vue-next'
import { useThemeStore } from '@/stores/theme'
import { lang, t, toggleLang } from '@/i18n'
import { useCommandPaletteStore } from '@/stores/commandPalette'
import { useActiveSection, useThemeToggle, scrollToId as go } from '@/composables/useNav'

const theme = useThemeStore()
const palette = useCommandPaletteStore()
const route = useRoute()
const toggleTheme = useThemeToggle()
const { active, progress } = useActiveSection()

const links = [
  { id: 'film', label: () => t('How it works', 'কীভাবে কাজ করে'), to: { path: '/', hash: '#film' } },
  { id: 'memory', label: () => t('Memory', 'মেমোরি'), to: { path: '/', hash: '#memory' } },
  { id: 'progress', label: () => t('Demo', 'ডেমো'), to: { path: '/', hash: '#progress' } },
  { id: 'results', label: () => t('Results', 'ফলাফল'), to: { path: '/', hash: '#results' } },
  { id: 'roadmap', label: () => t('Roadmap', 'রোডম্যাপ'), to: { path: '/', hash: '#roadmap' } },
  { id: 'faq', label: () => t('FAQ', 'প্রশ্নোত্তর'), to: { path: '/', hash: '#faq' } },
]

const nav = ref<HTMLElement | null>(null)
const pill = ref({ x: 0, w: 0 })

function movePill() {
  const el = nav.value?.querySelector<HTMLElement>('a.on')
  pill.value = el ? { x: el.offsetLeft, w: el.offsetWidth } : { x: pill.value.x, w: 0 }
}
watch([active, lang], () => nextTick(movePill))

onMounted(() => {
  window.addEventListener('resize', movePill)
  document.fonts?.ready.then(movePill)
})
onUnmounted(() => window.removeEventListener('resize', movePill))
</script>

<template>
  <header class="hdr">
    <div class="wrap">
      <div class="bar glass">
        <RouterLink v-if="route.path !== '/'" to="/" class="icon-btn back" aria-label="Home"><ChevronLeft :size="22" /></RouterLink>
        <RouterLink to="/" class="brand" aria-label="MEGAMIND home" @click="go('hero')">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="5" r="2.2" /><circle cx="5" cy="18" r="2.2" /><circle cx="19" cy="18" r="2.2" />
            <path d="M12 7.2v4.3M12 11.5 6.2 16.2M12 11.5l5.8 4.7" />
          </svg>
          <span>MEGAMIND</span>
        </RouterLink>

        <nav ref="nav" class="nav" aria-label="Main">
          <span class="pill" aria-hidden="true" :style="{ transform: `translateX(${pill.x}px)`, width: `${pill.w}px`, opacity: pill.w ? 1 : 0 }" />
          <RouterLink v-for="l in links" :key="l.id" :to="l.to" :class="{ on: active === l.id }" @click="go(l.id)">{{ l.label() }}</RouterLink>
        </nav>

        <div class="actions">
          <button class="icon-btn kbd" aria-label="Open command palette" @click="palette.openPalette()">
            <Command :size="16" :stroke-width="1.5" /><span class="font-mono">K</span>
          </button>
          <button class="icon-btn search" aria-label="Search" @click="palette.openPalette()"><Search :size="18" :stroke-width="1.5" /></button>
          <button class="icon-btn lang" :aria-label="t('Switch to Bangla', 'ইংরেজিতে দেখুন')" :lang="lang === 'bn' ? 'en' : 'bn'" @click="toggleLang">
            <span :class="{ on: lang === 'en' }">EN</span><i aria-hidden="true" /><span :class="{ on: lang === 'bn' }">বাং</span>
          </button>
          <button class="icon-btn" :aria-label="t(`Switch to ${theme.resolvedTheme === 'dark' ? 'light' : 'dark'} theme`, theme.resolvedTheme === 'dark' ? 'লাইট থিম' : 'ডার্ক থিম')" @click="toggleTheme">
            <Sun v-if="theme.resolvedTheme === 'dark'" :size="18" :stroke-width="1.5" />
            <Moon v-else :size="18" :stroke-width="1.5" />
          </button>
          <RouterLink class="btn btn--primary cta" :to="{ path: '/', hash: '#get' }" @click="go('get')">{{ t('Get MEGAMIND', 'MEGAMIND নিন') }}</RouterLink>
        </div>
        <span class="progress" aria-hidden="true" :style="{ transform: `scaleX(${progress})` }" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.hdr { position: sticky; top: 0; z-index: 50; padding-top: 12px; height: var(--hdr-h); }
.bar { display: flex; align-items: center; gap: 16px; height: 60px; padding: 0 10px 0 20px; border-radius: 999px; --glass-tint: color-mix(in srgb, var(--color-paper-3) 64%, transparent); }
.progress { position: absolute; left: 28px; right: 28px; bottom: 0; height: 2px; border-radius: 2px; background: linear-gradient(90deg, var(--color-accent), var(--color-ember)); transform-origin: left; }
.brand { display: inline-flex; align-items: center; gap: 8px; text-decoration: none; color: var(--color-ink); font-weight: 600; font-size: 1.0625rem; }
.brand svg { width: 20px; height: 20px; color: var(--color-accent); }
.nav { position: relative; display: flex; margin-inline: auto; }
.pill { position: absolute; left: 0; top: 0; bottom: 0; border-radius: 999px; background: color-mix(in srgb, var(--color-paper-3) 70%, transparent); box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.5), 0 4px 14px -6px rgb(var(--shade) / 0.36); transition: transform 500ms cubic-bezier(0.34, 1.3, 0.64, 1), width 500ms cubic-bezier(0.34, 1.3, 0.64, 1), opacity 200ms; }
[data-theme='dark'] .pill { background: rgb(255 214 170 / 0.12); box-shadow: inset 0 1px 0 rgb(255 222 180 / 0.2); }
.nav a { position: relative; padding: 12px 14px; border-radius: 999px; color: var(--color-ink-2); text-decoration: none; font-size: var(--text-sm); line-height: 1; white-space: nowrap; }
.nav a:hover, .nav a.on { color: var(--color-ink); }
.actions { display: flex; align-items: center; gap: 4px; }
.icon-btn { display: inline-flex; align-items: center; justify-content: center; gap: 4px; min-width: 40px; height: 40px; padding: 0 8px; border-radius: 999px; border: 0; background: transparent; color: var(--color-ink-2); cursor: pointer; font-size: var(--text-xs); }
.icon-btn:hover { background: color-mix(in srgb, var(--color-ink) 8%, transparent); color: var(--color-ink); }
.cta { border-radius: 999px; margin-left: 4px; }
.lang { gap: 6px; padding: 0 12px; font: 500 0.8125rem/1 var(--font-display); color: var(--color-muted); border: 1px dashed var(--color-rule-2); height: 36px; min-width: 0; }
.lang i { width: 1px; height: 12px; background: var(--color-rule-2); }
.lang .on { color: var(--color-accent); font-weight: 600; }
.back, .search { display: none; }
@media (max-width: 1080px) {
  .nav, .kbd { display: none; }
  .search { display: inline-flex; }
  .actions { margin-left: auto; }
  .icon-btn { min-width: 44px; height: 44px; }
  .brand { min-height: 44px; }
  .back { display: inline-flex; margin-right: -12px; }
}
@media (max-width: 1080px) and (max-height: 500px) {
  .hdr { padding-top: 6px; }
  .bar { height: 48px; }
  .cta { min-height: 40px; height: 40px; }
}
/* Phones: a flat app bar that runs edge to edge under the status bar. */
@media (max-width: 640px) {
  .hdr { padding-top: 0; height: var(--hdr-h); }
  .hdr > .wrap { padding: 0; }
  .bar { height: var(--hdr-h); gap: 8px; border-radius: 0; border-width: 0 0 1px; padding: env(safe-area-inset-top) max(8px, env(safe-area-inset-right)) 0 max(16px, env(safe-area-inset-left)); --glass-tint: color-mix(in srgb, var(--color-paper-3) 82%, transparent); box-shadow: 0 6px 20px -16px rgb(var(--shade) / 0.45); }
  .bar:has(.back) { padding-left: max(4px, env(safe-area-inset-left)); }
  .bar::before { display: none; }
  .back { margin-right: -8px; }
  .progress { left: 0; right: 0; }
  .cta { display: none; }
}
</style>
