<script setup lang="ts">
/** A simulation of the memory model. It learns and forgets tasks in a loop; visitors can also take over. */
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Check, Plus, Play, Pause } from 'lucide-vue-next'

const skills = [
  { id: 'login', name: 'Log in' }, { id: 'type', name: 'Type text' }, { id: 'attach', name: 'Attach media' },
  { id: 'publish', name: 'Publish' }, { id: 'save', name: 'Save' }, { id: 'export', name: 'Export file' },
]
const tasks = [
  { id: 'fb', name: 'FB post (web)', uses: ['login', 'type', 'attach', 'publish'] },
  { id: 'insta', name: 'Insta post (app)', uses: ['login', 'attach', 'type', 'publish'] },
  { id: 'invoice', name: 'Upload invoice', uses: ['login', 'attach', 'save'] },
  { id: 'report', name: 'Weekly report', uses: ['login', 'export', 'save'] },
]
const script = [
  { learned: [], note: 'Memory starts with only its base knowledge.' },
  { learned: ['fb'], note: 'Learns a web post. Four skills are stored.' },
  { learned: ['fb', 'insta'], note: 'Learns an app post. Nothing new to store, four counts go up.' },
  { learned: ['fb', 'insta', 'invoice'], note: 'Learns an invoice upload. Only Save is new.' },
  { learned: ['fb', 'insta', 'invoice', 'report'], note: 'Learns a weekly report. Only Export file is new.' },
  { learned: ['insta', 'invoice', 'report'], note: 'Forgets the web post. Its skills are still used, so they stay.' },
  { learned: ['invoice', 'report'], note: 'Forgets the app post. Type text and Publish reach zero and are pruned.' },
  { learned: ['report'], note: 'Forgets the invoice. Attach media is pruned.' },
]
const STEP = 1700
const RESUME = 6000

// Shown as is when motion is reduced: two tasks sharing one set of skills.
const learned = ref(['fb', 'insta'])
const note = ref(script[2]!.note)
const paused = ref(false)
const root = ref<HTMLElement | null>(null)
let step = -1
let visible = false
let timer = 0
let io: IntersectionObserver | null = null

function schedule(delay: number) {
  clearTimeout(timer)
  if (visible && !paused.value) timer = window.setTimeout(advance, delay)
}
function advance() {
  step = (step + 1) % script.length
  learned.value = script[step]!.learned
  note.value = script[step]!.note
  schedule(STEP)
}
function togglePlay() {
  paused.value = !paused.value
  if (paused.value) clearTimeout(timer)
  else advance()
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) paused.value = true
  io = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting
    if (visible) schedule(200)
    else clearTimeout(timer)
  }, { threshold: 0.3 })
  if (root.value) io.observe(root.value)
})
onUnmounted(() => {
  clearTimeout(timer)
  io?.disconnect()
})

const active = computed(() => tasks.filter((t) => learned.value.includes(t.id)))
const count = (id: string) => active.value.filter((t) => t.uses.includes(id)).length
const stored = computed(() => skills.filter((s) => count(s.id) > 0).length)
const copied = computed(() => active.value.reduce((n, t) => n + t.uses.length, 0))

function toggle(id: string) {
  learned.value = learned.value.includes(id) ? learned.value.filter((x) => x !== id) : [...learned.value, id]
  note.value = 'Your turn. The loop picks up again in a few seconds.'
  schedule(RESUME)
}
const tx = (i: number) => 90 + i * 180
const sx = (i: number) => 62 + i * 119
function edge(task: number, skill: string) {
  const x = sx(skills.findIndex((s) => s.id === skill))
  return `M${tx(task)} 66C${tx(task)} 150 ${x} 130 ${x} 228`
}
</script>

<template>
  <div ref="root" class="lab card">
    <div class="auto">
      <button class="play" :aria-label="paused ? 'Play the loop' : 'Pause the loop'" @click="togglePlay">
        <Play v-if="paused" :size="16" /><Pause v-else :size="16" />
      </button>
      <p :key="note" class="note-line" :aria-live="paused ? 'polite' : 'off'">{{ note }}</p>
    </div>
    <div class="tasks" role="group" aria-label="Tasks the agent has learned">
      <button v-for="t in tasks" :key="t.id" :aria-pressed="learned.includes(t.id)" @click="toggle(t.id)">
        <Check v-if="learned.includes(t.id)" :size="15" /><Plus v-else :size="15" />{{ t.name }}
      </button>
    </div>

    <div class="scroll">
      <svg viewBox="0 0 720 320" role="img" :aria-label="`${active.length} tasks share ${stored} stored skills`">
        <g v-for="(t, i) in tasks" :key="t.id">
          <template v-for="(u, n) in t.uses" :key="u">
            <path class="edge" :class="{ off: !learned.includes(t.id) }" pathLength="1" :d="edge(i, u)" />
            <path
              v-if="learned.includes(t.id)" class="pulse" pathLength="1" :d="edge(i, u)"
              :style="{ animationDelay: `${i * 130 + n * 90}ms` }"
            />
          </template>
          <g class="big" :class="{ off: !learned.includes(t.id) }" @click="toggle(t.id)">
            <rect :x="tx(i) - 76" y="30" width="152" height="36" rx="10" />
            <text :x="tx(i)" y="53">{{ t.name }}</text>
          </g>
        </g>
        <g v-for="(s, i) in skills" :key="s.id" class="small" :class="{ off: count(s.id) === 0, shared: count(s.id) > 1 }">
          <rect v-if="count(s.id)" :key="`ring-${count(s.id)}`" class="ring" :x="sx(i) - 52" y="228" width="104" height="38" rx="19" />
          <rect :x="sx(i) - 52" y="228" width="104" height="38" rx="19" />
          <text :x="sx(i)" y="252">{{ s.name }}</text>
          <text :key="count(s.id)" class="count" :x="sx(i)" y="288">{{ count(s.id) ? `×${count(s.id)}` : 'pruned' }}</text>
        </g>
      </svg>
    </div>

    <ul class="compact">
      <li v-for="s in skills" :key="s.id" :class="{ off: !count(s.id), shared: count(s.id) > 1 }">
        <span>{{ s.name }}</span><b :key="count(s.id)">{{ count(s.id) ? `×${count(s.id)}` : 'pruned' }}</b>
      </li>
    </ul>

    <div class="tally">
      <p><b :key="stored">{{ stored }}</b><span>skills stored when shared</span></p>
      <p><b :key="copied">{{ copied }}</b><span>if every task kept its own copy</span></p>
      <p class="note">A simulation of the planned memory model, not the running system</p>
    </div>
  </div>
</template>

<style scoped>
.lab { padding: 20px; min-width: 0; }
.tasks { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
.tasks button { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 0 14px; border-radius: 999px; border: 1px solid var(--color-rule-2); background: transparent; color: var(--color-muted); font: 500 var(--text-sm) var(--font-display); cursor: pointer; }
.tasks button[aria-pressed='true'] { background: var(--color-ink); border-color: var(--color-ink); color: var(--color-paper); }
.scroll > svg { display: block; width: 100%; }
.compact { display: none; list-style: none; margin: 8px 0 16px; padding: 0; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.compact li { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--color-rule-2); font-size: var(--text-sm); transition: opacity 400ms; }
.compact li.shared { border: 2px solid var(--color-ember); }
.compact li.off { opacity: 0.45; }
.compact b { font: 500 var(--text-xs) var(--font-mono); color: var(--color-ember); }
@media (max-width: 640px) { .scroll { display: none; } .compact { display: grid; } }
.edge { fill: none; stroke: var(--color-accent); stroke-width: 1.5; opacity: 0.55; stroke-dasharray: 1; transition: stroke-dashoffset 700ms var(--ease-out), opacity 400ms; }
.edge.off { stroke-dashoffset: 1; opacity: 0; }
.auto { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.play { flex: none; width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; border: 0; background: var(--color-ink); color: var(--color-paper); cursor: pointer; position: relative; z-index: 1; }
.note-line { min-height: 3em; display: flex; align-items: center; font-weight: 500; font-size: var(--text-md); line-height: 1.5; animation: note-in 350ms var(--ease-out); }
@keyframes note-in { from { opacity: 0; transform: translateY(8px); } }
/* A spark travels down each live branch, from the task to the skill it uses. */
.pulse { fill: none; stroke: var(--color-ember); stroke-width: 3; stroke-linecap: round; stroke-dasharray: 0.06 1.2; stroke-dashoffset: 0.06; animation: travel 1.5s linear infinite both; }
@keyframes travel { from { stroke-dashoffset: 0.06; } to { stroke-dashoffset: -1; } }
.small > .ring { fill: none; stroke: var(--color-ember); stroke-width: 2; opacity: 0; transform-box: fill-box; transform-origin: center; animation: ring 700ms var(--ease-out); }
@keyframes ring { from { opacity: 0.9; transform: scale(1); } to { opacity: 0; transform: scale(1.3, 1.7); } }
.count, .compact b, .tally b { animation: bump 450ms cubic-bezier(0.34, 1.56, 0.64, 1); }
.count { transform-box: fill-box; transform-origin: center; }
.tally b, .compact b { display: inline-block; }
@keyframes bump { from { opacity: 0.2; transform: scale(1.7); } }
.big:not(.off) { animation: learn 500ms cubic-bezier(0.34, 1.56, 0.64, 1); transform-box: fill-box; transform-origin: center; }
@keyframes learn { from { transform: scale(0.8); } }
@media (prefers-reduced-motion: reduce) { .pulse { display: none; } }
text { font: 500 13px var(--font-display); text-anchor: middle; fill: var(--color-ink); }
.big { cursor: pointer; transition: opacity 400ms; }
.big rect { fill: var(--color-accent); }
.big text { fill: var(--color-accent-ink); }
.big.off rect { fill: transparent; stroke: var(--color-rule-2); stroke-dasharray: 4 4; }
.big.off text { fill: var(--color-muted); }
.small { transition: opacity 500ms, transform 500ms var(--ease-out); }
.small rect { fill: var(--color-paper-2); stroke: var(--color-rule-2); }
.small.shared rect { stroke: var(--color-ember); stroke-width: 2.5; }
.small.off { opacity: 0.3; transform: translateY(10px); }
.count { font: 500 12px var(--font-mono); fill: var(--color-ember); }
.tally { display: flex; flex-wrap: wrap; gap: 8px 32px; align-items: baseline; border-top: 1px solid var(--color-rule); padding-top: 16px; }
.tally p { display: flex; align-items: baseline; gap: 8px; font-size: var(--text-sm); }
.tally b { font: 400 2rem/1 var(--font-serif); }
.tally span, .note { color: var(--color-muted); }
.note { margin-left: auto; font-size: var(--text-xs) !important; }
</style>
