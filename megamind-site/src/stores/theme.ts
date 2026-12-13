import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export type ThemeOption = 'dark' | 'light' | 'system'

export const useThemeStore = defineStore('theme', () => {
  const theme = ref<ThemeOption>('system')

  const resolvedTheme = computed(() => {
    if (theme.value === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return theme.value
  })

  function setTheme(t: ThemeOption) {
    theme.value = t
    localStorage.setItem('megamind-theme', t)
    const resolved = t === 'system'
      ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      : t
    document.documentElement.setAttribute('data-theme', resolved)
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'dark' ? '#17120f' : '#f3f5f0')
  }

  function init() {
    const stored = localStorage.getItem('megamind-theme') as ThemeOption | null
    setTheme(stored ?? 'system')
  }

  return { theme, resolvedTheme, setTheme, init }
})
