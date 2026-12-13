<script setup lang="ts">
/** Appears near the end of a page and returns to the top in one click. */
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { ArrowUp } from 'lucide-vue-next'

const route = useRoute()
const show = ref(false)

function check() {
  const left = document.documentElement.scrollHeight - window.innerHeight - window.scrollY
  // On small screens, stay out of the way while the button would sit on a team member.
  const team = window.innerWidth <= 1080 ? document.querySelector('#team .grid')?.getBoundingClientRect() : null
  const covering = !!team && team.top < window.innerHeight && team.bottom > window.innerHeight - 160
  show.value = !covering && window.scrollY > window.innerHeight && left < window.innerHeight * 0.8
}
function toTop() {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' })
  document.getElementById('content')?.focus({ preventScroll: true })
}
watch(() => route.path, () => nextTick(check))
onMounted(() => {
  window.addEventListener('scroll', check, { passive: true })
  window.addEventListener('resize', check)
  check()
})
onUnmounted(() => {
  window.removeEventListener('scroll', check)
  window.removeEventListener('resize', check)
})
</script>

<template>
  <Transition name="rise">
    <button v-if="show" class="to-top glass" aria-label="Back to top" @click="toTop">
      <ArrowUp :size="18" /><span>Back to top</span>
    </button>
  </Transition>
</template>

<style scoped>
.to-top { position: fixed; right: clamp(16px, 3vw, 32px); bottom: calc(var(--tabbar-h) + clamp(12px, 3vw, 32px)); z-index: 45; display: inline-flex; align-items: center; gap: 8px; min-width: 48px; height: 48px; justify-content: center; padding: 0 20px 0 16px; border-radius: 999px; color: var(--color-ink); font: 600 var(--text-sm) var(--font-display); cursor: pointer; transition: transform var(--dur-normal) var(--ease-out); }
.to-top:hover { transform: translateY(-3px); }
.to-top:hover svg { animation: nudge 700ms var(--ease-out) infinite; }
@keyframes nudge { 50% { transform: translateY(-3px); } }
.rise-enter-active, .rise-leave-active { transition: opacity 300ms var(--ease-out), transform 300ms var(--ease-out); }
.rise-enter-from, .rise-leave-to { opacity: 0; transform: translateY(16px) scale(0.9); }
@media (max-width: 640px) { .to-top { width: 48px; padding: 0; } .to-top span { display: none; } }
</style>
