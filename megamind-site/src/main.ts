import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import { router } from './router'
import { useThemeStore } from './stores/theme'
import { vReveal } from './directives/reveal'
import './styles/base.css'
import './styles/paper.css'
import { initLang } from './i18n'

const app = createApp(App)
const pinia = createPinia()
app.use(pinia)
app.use(router)
app.directive('reveal', vReveal)

const themeStore = useThemeStore()
themeStore.init()
initLang()

app.mount('#app')
