<script setup lang="ts">
import { nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import { Search } from 'lucide-vue-next'
import { useCommandPaletteStore } from '@/stores/commandPalette'
import { useThemeStore } from '@/stores/theme'
import { useRouter } from 'vue-router'
import { siteConfig } from '@/config/site.config'

const store = useCommandPaletteStore()
const themeStore = useThemeStore()
const router = useRouter()
const query = ref('')

interface Command {
  id: string
  label: string
  category: 'Section' | 'Action'
  action: () => void
}

function scrollToSection(id: string) {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
  else router.push({ path: '/', hash: `#${id}` })
  store.close()
}

const commands: Command[] = [
  // Actions
  {
    id: 'arch',
    label: 'Open the architecture page',
    category: 'Action',
    action: () => {
      store.close()
      router.push('/architecture')
    },
  },
  {
    id: 'theme',
    label: 'Switch light or dark theme',
    category: 'Action',
    action: () => {
      themeStore.setTheme(themeStore.resolvedTheme === 'dark' ? 'light' : 'dark')
      store.close()
    },
  },
  {
    id: 'repo',
    label: 'Open GitHub repository',
    category: 'Action',
    action: () => {
      window.open(siteConfig.repoUrl, '_blank')
      store.close()
    },
  },
  // Sections
  { id: 'sec-hero', label: 'Top', category: 'Section', action: () => scrollToSection('hero') },
  { id: 'sec-film', label: 'How it works', category: 'Section', action: () => scrollToSection('film') },
  { id: 'sec-why', label: 'The problem', category: 'Section', action: () => scrollToSection('why') },
  { id: 'sec-memory', label: 'Skill memory', category: 'Section', action: () => scrollToSection('memory') },
  { id: 'sec-system', label: 'System map', category: 'Section', action: () => scrollToSection('system') },
  { id: 'sec-progress', label: 'What works today', category: 'Section', action: () => scrollToSection('progress') },
  { id: 'sec-compare', label: 'Comparison', category: 'Section', action: () => scrollToSection('compare') },
  { id: 'sec-usecases', label: 'Use cases', category: 'Section', action: () => scrollToSection('usecases') },
  { id: 'sec-roadmap', label: 'Roadmap', category: 'Section', action: () => scrollToSection('roadmap') },
  { id: 'sec-get', label: 'Get MEGAMIND', category: 'Section', action: () => scrollToSection('get') },
  { id: 'sec-faq', label: 'FAQ', category: 'Section', action: () => scrollToSection('faq') },
  { id: 'sec-contact', label: 'Follow the project', category: 'Section', action: () => scrollToSection('contact') },
]

const filtered = ref(commands)
const selected = ref(0)
const input = ref<HTMLInputElement | null>(null)
let opener: HTMLElement | null = null

watch(query, (q) => {
  const lq = q.toLowerCase()
  filtered.value = commands.filter((c) => c.label.toLowerCase().includes(lq))
  selected.value = 0
})

watch(() => store.open, async (open) => {
  if (!open) {
    opener?.focus()
    return
  }
  opener = document.activeElement as HTMLElement | null
  query.value = ''
  selected.value = 0
  await nextTick()
  input.value?.focus()
})

function onInputKey(e: KeyboardEvent) {
  const n = filtered.value.length
  if (e.key === 'Tab') e.preventDefault()
  if (!n) return
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    selected.value = (selected.value + (e.key === 'ArrowDown' ? 1 : n - 1)) % n
    nextTick(() => document.getElementById(`cmd-${filtered.value[selected.value]?.id}`)?.scrollIntoView({ block: 'nearest' }))
  } else if (e.key === 'Enter') {
    e.preventDefault()
    filtered.value[selected.value]?.action()
  }
}

function onKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
    e.preventDefault()
    store.toggle()
  }
  if (e.key === 'Escape') store.close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <div v-if="store.open" class="overlay" @click.self="store.close()">
      <div class="dialog glass" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="search">
          <Search :size="16" :stroke-width="1.5" />
          <input
            ref="input" v-model="query" placeholder="Search" aria-label="Search commands"
            role="combobox" aria-expanded="true" aria-controls="cmd-list"
            :aria-activedescendant="filtered[selected] ? `cmd-${filtered[selected]!.id}` : undefined"
            @keydown="onInputKey"
          />
          <kbd>esc</kbd>
        </div>
        <ul id="cmd-list" role="listbox">
          <li
            v-for="(cmd, i) in filtered" :id="`cmd-${cmd.id}`" :key="cmd.id" role="option"
            :aria-selected="i === selected" @mousemove="selected = i" @click="cmd.action()"
          >
            <span>{{ cmd.label }}</span>
            <small>{{ cmd.category }}</small>
          </li>
          <li v-if="filtered.length === 0" class="empty">Nothing matches</li>
        </ul>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.overlay { position: fixed; inset: 0; z-index: 9999; display: flex; align-items: flex-start; justify-content: center; padding: 14vh 16px 16px; background: var(--scrim); }
.dialog { width: min(560px, 100%); overflow: hidden; --glass-tint: color-mix(in srgb, var(--color-paper-3) 74%, transparent); border-radius: 24px; animation: open 200ms var(--ease-out); }
@keyframes open { from { opacity: 0; transform: translateY(-8px) scale(0.98); } }
.search { display: flex; align-items: center; gap: 12px; padding: 0 20px; border-bottom: 1px solid var(--color-rule); color: var(--color-muted); }
input { flex: 1; min-width: 0; padding: 16px 0; background: none; border: 0; outline: 0; font: 400 var(--text-md) var(--font-body); color: var(--color-ink); }
kbd { font: 400 0.75rem var(--font-mono); padding: 0 6px; border: 1px solid var(--color-rule); border-bottom-width: 2px; border-radius: 5px; }
ul { list-style: none; margin: 0; padding: 8px; max-height: min(400px, 56vh); overflow-y: auto; }
li { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 10px 12px; border-radius: var(--radius-sm); font-size: var(--text-sm); cursor: pointer; }
li[aria-selected='true'] { background: var(--color-accent-soft); }
small { color: var(--color-muted); font-size: var(--text-xs); }
.empty { justify-content: center; color: var(--color-muted); cursor: default; }
@media (max-width: 640px) {
  .overlay { padding: calc(12px + env(safe-area-inset-top)) 12px 12px; }
  li { min-height: 48px; }
  kbd { display: none; }
}
</style>
