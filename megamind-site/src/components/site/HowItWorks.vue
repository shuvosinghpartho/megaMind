<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const steps = [
  { name: 'Record the task', text: 'Do it yourself once. No code, selectors or API access.' },
  { name: 'It finds the elements', text: 'A 6 MB vision model picks out buttons and icons by what they are, not where they sit.' },
  { name: 'It decides what to keep', text: 'Only repeated, cohesive actions move to long-term memory. Noise expires.' },
  { name: 'It reuses the skill', text: 'Shared steps are stored once and pruned when nothing uses them.' },
]
const views = [
  { head: 'Short-term memory', rows: [['Open the drafts folder', '00:04'], ['Log in', '00:11'], ['Attach the report', '00:19'], ['Press Publish', '00:27']] },
  { head: 'Detected elements', rows: [['Folder', 'icon'], ['Log in', 'button'], ['Attach', 'button'], ['Publish', 'button']] },
  { head: 'Growth-check gate', rows: [['Repetition', 'passed'], ['Cohesion', 'passed'], ['Relevance', 'passed'], ['Persistence', 'passed']] },
  { head: 'Tasks that use “Log in”', rows: [['Publish report', 'Big Tree'], ['Upload invoice', 'Big Tree']] },
]
const active = ref(0)
const root = ref<HTMLElement | null>(null)
const playing = ref(false)
let timer = 0
let io: IntersectionObserver | null = null

function stop() {
  playing.value = false
  clearInterval(timer)
}
function pick(i: number) {
  active.value = i
  stop()
  io?.disconnect()
}
onMounted(() => {
  if (!root.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  io = new IntersectionObserver(([entry]) => {
    stop()
    if (!entry?.isIntersecting) return
    playing.value = true
    timer = window.setInterval(() => (active.value = (active.value + 1) % steps.length), 3600)
  }, { threshold: 0.4 })
  io.observe(root.value)
})
onUnmounted(() => {
  stop()
  io?.disconnect()
})
</script>

<template>
  <section id="how" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>From a screen recording to a lasting skill</h2>
        <p class="sec-sub">Short-term memory holds what it just saw. Long-term memory holds what is worth keeping.</p>
      </div>

      <div ref="root" class="layout" @pointerenter="stop" @focusin="stop">
        <ol>
          <li v-for="(s, i) in steps" :key="s.name" v-reveal="i * 90">
            <button :class="{ on: active === i }" :aria-pressed="active === i" @click="pick(i)">
              <span class="n font-mono">{{ i + 1 }}</span>
              <span><b>{{ s.name }}</b><span class="d">{{ s.text }}</span></span>
              <i v-if="playing && active === i" class="timer" aria-hidden="true" />
            </button>
          </li>
        </ol>

        <div v-reveal="200" class="view card" :aria-live="playing ? 'off' : 'polite'">
          <header>
            <h3>{{ views[active]!.head }}</h3>
            <span v-if="active === 3" class="ref">×2</span>
          </header>
          <ul :key="active">
            <li v-for="([a, b], i) in views[active]!.rows" :key="a" :style="{ animationDelay: `${i * 110}ms` }"><span>{{ a }}</span><span class="font-mono">{{ b }}</span></li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: 48px; align-items: start; }
ol, ul { list-style: none; margin: 0; padding: 0; }
ol { display: grid; gap: 4px; }
button {
  width: 100%; display: grid; grid-template-columns: 24px 1fr; gap: 12px; padding: 16px;
  text-align: left; font: inherit; color: inherit; cursor: pointer;
  background: transparent; border: 1px solid transparent; border-radius: var(--radius-card);
  transition: background-color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out);
}
button:hover { background: var(--color-paper-2); }
button.on { background: var(--color-paper-3); border-color: var(--color-rule); }
.n { font-size: var(--text-xs); line-height: 26px; color: var(--color-muted); }
.on .n { color: var(--color-accent); }
b { display: block; font-weight: 500; font-size: var(--text-title); }
.d { display: block; color: var(--color-muted); font-size: var(--text-sm); }
.view { padding: 8px 24px 16px; min-height: 280px; }
header { display: flex; align-items: center; justify-content: space-between; padding-block: 16px; border-bottom: 1px solid var(--color-rule-2); }
.view li { display: flex; justify-content: space-between; gap: 16px; padding-block: 16px; border-bottom: 1px solid var(--color-rule); font-size: var(--text-sm); }
.view li:last-child { border-bottom: 0; }
.view li span:last-child { color: var(--color-muted); font-size: var(--text-xs); }
button { position: relative; overflow: hidden; }
.timer { position: absolute; left: 0; bottom: 0; width: 100%; height: 2px; background: var(--color-ember); transform-origin: left; animation: fill 3600ms linear both; }
@keyframes fill { from { transform: scaleX(0); } }
.view li { animation: row-in 500ms var(--ease-out) both; }
@keyframes row-in { from { opacity: 0; transform: translateY(10px); } }
@media (max-width: 900px) { .layout { grid-template-columns: minmax(0, 1fr); gap: 24px; } }
</style>
