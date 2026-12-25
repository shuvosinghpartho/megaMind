<script setup lang="ts">
/**
 * The architecture as a drawing board. A signal walks the whole pipeline, from a screen recording to a replayed skill,
 * lighting each part as it arrives. Pick a part to stop the walk and read its job.
 */
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Video, ScanSearch, Timer, ShieldCheck, Network, Sprout, Play, Scissors } from 'lucide-vue-next'
import { modules, stateLabel } from '@/content/project'
import { t, tr, num } from '@/i18n'

const W = 960
const H = 560
const box = (x: number, y: number, w: number, h: number) => ({
  left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%`,
})

const icons = { encoder: ScanSearch, stm: Timer, gate: ShieldCheck, ltm: Network, root: Sprout, gc: Scissors } as const
const notes = computed<Record<string, string>>(() => ({
  encoder: t('names every element', 'প্রতিটি এলিমেন্টের নাম দেয়'),
  stm: t('holds what it just saw', 'সদ্য দেখা জিনিস ধরে রাখে'),
  gate: t('lets only repeats through', 'শুধু পুনরাবৃত্তি ঢোকে'),
  ltm: t('Big and Small Trees', 'বড় ও ছোট গাছ'),
  root: t('one lookup point', 'একটি লুকআপ পয়েন্ট'),
  gc: t('prunes what nobody uses', 'অব্যবহৃত জিনিস ছাঁটে'),
}))
const tint: Record<string, string> = { encoder: 'sky', stm: 'sage', gate: 'sage', ltm: 'sage', root: 'sage', gc: 'peach' }
const byId = (id: string) => modules.find((m) => m.id === id)!
const memory = ['stm', 'gate', 'ltm', 'root']

/** The walk, in the order a recording meets each part. */
const walk = ['src', 'encoder', 'stm', 'gate', 'ltm', 'root', 'out', 'gc']

// Wires are drawn on the board's own grid, so they scale with it. `to` is the part that lights the wire.
const wires = [
  { id: 'w1', d: 'M140 230H180', to: 'encoder', tone: 'go' },
  { id: 'w2', d: 'M330 230C366 230 366 134 400 134', to: 'stm', tone: 'go' },
  { id: 'w3', d: 'M710 362C750 362 750 230 785 230', to: 'out', tone: 'go' },
  { id: 'w4', d: 'M555 440V410', to: 'gc', tone: 'prune' },
]

const active = ref('encoder')
const lit = ref('')
const current = computed(() => byId(active.value))
const index = computed(() => modules.findIndex((m) => m.id === active.value) + 1)

const root = ref<HTMLElement | null>(null)
const STEP = 1250
let step = -1
let timer = 0
let visible = false
let still = false
let io: IntersectionObserver | null = null

function schedule(delay: number) {
  clearTimeout(timer)
  if (visible && !still) timer = window.setTimeout(advance, delay)
}
function advance() {
  step = (step + 1) % walk.length
  lit.value = walk[step]!
  if (isModule(lit.value)) active.value = lit.value
  schedule(STEP)
}
const isModule = (id: string) => modules.some((m) => m.id === id)
function pick(id: string) {
  active.value = id
  lit.value = id
  step = walk.indexOf(id)
  // The signal never stops for the reader: it carries on from the part they picked.
  schedule(STEP)
}

onMounted(() => {
  still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  io = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting
    if (visible) schedule(300)
    else clearTimeout(timer)
  }, { threshold: 0.25 })
  if (root.value) io.observe(root.value)
})
onUnmounted(() => {
  clearTimeout(timer)
  io?.disconnect()
})

const isLit = (id: string) => lit.value === id
const inMemory = computed(() => memory.includes(lit.value))
</script>

<template>
  <div ref="root" class="system">
    <div class="canvas">
      <div class="board">
        <svg class="wires" :viewBox="`0 0 ${W} ${H}`" aria-hidden="true">
          <g v-for="w in wires" :key="w.id" :class="[w.tone, { on: isLit(w.to) }]">
            <path :d="w.d" class="wire" />
            <path v-if="isLit(w.to)" :key="`${w.id}-${step}`" :d="w.d" class="beam" />
          </g>
        </svg>

        <div class="end" :class="{ lit: isLit('src') }" :style="box(20, 170, 120, 120)">
          <span class="tile"><Video :size="26" :stroke-width="1.5" /></span>
          <b>{{ t('Screen recording', 'স্ক্রিন রেকর্ডিং') }}</b><small>{{ t('a person doing a task', 'একজন কাজ করছেন') }}</small>
        </div>
        <i class="drop" aria-hidden="true" />

        <button
          class="node tint-sky" :class="{ on: active === 'encoder', lit: isLit('encoder') }" :style="box(180, 160, 150, 140)"
          :aria-pressed="active === 'encoder'" @click="pick('encoder')"
        >
          <span class="tile"><ScanSearch :size="26" :stroke-width="1.5" /></span>
          <b>{{ tr(byId('encoder').name) }}</b><small>{{ notes.encoder }}</small>
        </button>
        <i class="drop" aria-hidden="true" />

        <div class="hub card" :class="{ glow: inMemory }" :style="box(400, 50, 310, 360)">
          <header><span class="tag">{{ t('Memory', 'মেমোরি') }}</span><small>{{ t('where skills are kept', 'যেখানে স্কিল থাকে') }}</small></header>
          <button
            v-for="id in memory" :key="id" class="row" :class="{ on: active === id, lit: isLit(id) }"
            :aria-pressed="active === id" @click="pick(id)"
          >
            <span class="tile"><component :is="icons[id as keyof typeof icons]" :size="20" :stroke-width="1.5" /></span>
            <span class="txt"><b>{{ tr(byId(id).name) }}</b><small>{{ notes[id] }}</small></span>
          </button>
        </div>
        <i class="drop" aria-hidden="true" />

        <div class="end out" :class="{ lit: isLit('out') }" :style="box(785, 170, 130, 120)">
          <span class="tile"><Play :size="26" :stroke-width="1.5" /></span>
          <b>{{ t('Replay', 'রিপ্লে') }}</b><small>{{ t('runs the skill by itself', 'স্কিল নিজে চালায়') }}</small>
        </div>

        <button
          class="node gc tint-peach" :class="{ on: active === 'gc', lit: isLit('gc') }" :style="box(470, 436, 170, 110)"
          :aria-pressed="active === 'gc'" @click="pick('gc')"
        >
          <span class="tile"><Scissors :size="24" :stroke-width="1.5" /></span>
          <b>{{ tr(byId('gc').name) }}</b><small>{{ notes.gc }}</small>
        </button>
      </div>

      <ul class="legend" aria-label="Legend">
        <li><i class="k go" />{{ t('signal', 'সিগন্যাল') }}</li>
        <li><i class="k prune" />{{ t('pruned', 'ছাঁটা') }}</li>
        <li><i class="k pin" />{{ t('your pick', 'আপনার বাছাই') }}</li>
      </ul>
    </div>

    <article :key="active" class="detail card" :class="`tint-${tint[active]}`" aria-live="polite">
      <div class="who">
        <p class="eyebrow">{{ num(index) }} / {{ num(modules.length) }}</p>
        <h3>{{ tr(current.name) }}</h3>
        <p class="role">{{ tr(current.role) }}</p>
      </div>
      <dl>
        <div><dt>{{ t('In', 'ইনপুট') }}</dt><dd>{{ tr(current.input) }}</dd></div>
        <div><dt>{{ t('Out', 'আউটপুট') }}</dt><dd>{{ tr(current.output) }}</dd></div>
        <div><dt>{{ t('Status', 'অবস্থা') }}</dt><dd><span class="tag">{{ tr(stateLabel[current.state]) }}</span></dd></div>
      </dl>
    </article>
  </div>
</template>

<style scoped>
.system { display: grid; gap: 20px; }
.canvas { padding: clamp(16px, 3vw, 36px); }
.board { position: relative; aspect-ratio: 960 / 560; container-type: inline-size; }
.wires { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }

/* Wires: a dashed thread, with a bright beam that runs along it when the signal arrives. */
.wire { fill: none; stroke: color-mix(in oklab, var(--color-accent) 38%, var(--color-rule-2)); stroke-width: 1.75; stroke-dasharray: 3 7; stroke-linecap: round; }
.beam { fill: none; stroke: var(--color-accent); stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 34 1200; stroke-dashoffset: 34; animation: beam 1.05s cubic-bezier(0.5, 0, 0.3, 1) both; filter: drop-shadow(0 0 5px color-mix(in oklab, var(--color-accent) 70%, transparent)); }
.prune .wire { stroke: color-mix(in oklab, var(--stroke-peach) 60%, var(--color-rule-2)); }
.prune .beam { stroke: var(--stroke-peach); filter: drop-shadow(0 0 5px color-mix(in oklab, var(--stroke-peach) 70%, transparent)); animation-direction: reverse; }
@keyframes beam { to { stroke-dashoffset: -430; } }

/* Parts */
.end, .node, .hub { position: absolute; }
.end, .node { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 6px; text-align: center; color: var(--color-ink); font: inherit; }
.node { cursor: pointer; border: 1px solid var(--color-rule-2); border-radius: 22px; box-shadow: var(--lift); transition: transform var(--dur-normal) var(--ease-out), box-shadow var(--dur-normal) var(--ease-out), border-color var(--dur-normal) var(--ease-out); }
.node:hover { transform: translateY(-3px); box-shadow: var(--pop); }
.node.on { border-color: var(--color-accent); box-shadow: 0 0 0 1.5px var(--color-accent), var(--pop); }
.end b, .node b { font: 600 clamp(0.6875rem, 1.45cqw, 0.9375rem)/1.2 var(--font-display); color: var(--color-ink); }
.end small, .node small { max-width: 16ch; font: 400 clamp(0.625rem, 1.15cqw, 0.75rem)/1.35 var(--font-display); color: var(--color-muted); }
.tile { flex: none; display: grid; place-items: center; width: clamp(40px, 6.2cqw, 60px); height: clamp(40px, 6.2cqw, 60px); border-radius: 18px; background: var(--color-paper-3); border: 1px solid var(--color-rule-2); box-shadow: var(--hair); color: var(--color-ink); transition: background var(--dur-normal) var(--ease-out), color var(--dur-normal) var(--ease-out), transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1); }
.lit > .tile, .lit .tile { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); transform: scale(1.1) rotate(-4deg); }
.node.lit { border-color: var(--color-accent); }
.gc.lit .tile { background: var(--stroke-peach); border-color: var(--stroke-peach); }
.end.lit b, .node.lit b { color: var(--color-ink); }

/* Memory hub: one card that holds four parts. A light circles its edge while the signal is inside. */
.hub { display: flex; flex-direction: column; gap: 8px; padding: 14px; border-radius: 26px; --a: 0deg; }
.hub header { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 2px 4px 4px; }
.hub header small { font-size: 0.75rem; color: var(--color-muted); }
.hub::before { content: ''; position: absolute; inset: -1px; border-radius: inherit; padding: 2px; pointer-events: none; opacity: 0; transition: opacity 400ms var(--ease-out);
  background: conic-gradient(from var(--a), transparent 0 70%, var(--color-accent) 92%, transparent); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; }
.hub.glow::before { opacity: 1; animation: orbit 2.6s linear infinite; }
@property --a { syntax: '<angle>'; inherits: false; initial-value: 0deg; }
@keyframes orbit { to { --a: 360deg; } }
.row { position: relative; flex: 1; display: flex; align-items: center; gap: 12px; padding: 0 12px; text-align: left; cursor: pointer; font: inherit; color: var(--color-ink); background: var(--color-paper-2); border: 1px solid transparent; border-radius: 18px; transition: background var(--dur-normal) var(--ease-out), border-color var(--dur-normal) var(--ease-out), transform var(--dur-normal) var(--ease-out); }
.row:hover { transform: translateX(3px); }
.row .tile { width: clamp(34px, 4.6cqw, 46px); height: clamp(34px, 4.6cqw, 46px); border-radius: 14px; }
.txt { display: grid; gap: 1px; min-width: 0; }
.txt b { font: 600 clamp(0.75rem, 1.5cqw, 0.9375rem)/1.2 var(--font-display); }
.txt small { font: 400 clamp(0.625rem, 1.15cqw, 0.75rem)/1.3 var(--font-display); color: var(--color-muted); }
.row.on { background: var(--color-paper-3); border-color: var(--color-accent); }
.row.lit { background: var(--color-accent-soft); }
/* A short thread joins each row to the next. */
.row + .row::before { content: ''; position: absolute; left: 30px; top: -9px; width: 2px; height: 9px; background: var(--color-rule-2); transition: background var(--dur-normal); }
.row.lit + .row::before, .row + .row.lit::before { background: var(--color-accent); }

.drop { display: none; }

.legend { list-style: none; display: flex; flex-wrap: wrap; gap: 8px 24px; margin: 20px 0 0; padding: 0; font-size: var(--text-xs); color: var(--color-muted); }
.legend li { display: inline-flex; align-items: center; gap: 8px; }
.k { width: 22px; height: 3px; border-radius: 3px; background: var(--color-accent); }
.k.prune { background: var(--stroke-peach); }
.k.pin { height: 10px; width: 10px; border-radius: 50%; background: transparent; border: 2px solid var(--color-accent); }

/* The note card under the board follows the part in view. */
.detail { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: clamp(20px, 4vw, 48px); align-items: center; padding: clamp(20px, 3vw, 32px); animation: rise 420ms var(--ease-out) both; }
.who .eyebrow { margin-bottom: 12px; color: inherit; }
.detail h3 { font: 400 clamp(1.625rem, 3vw, 2.25rem)/1.1 var(--font-serif); letter-spacing: -0.015em; color: var(--color-ink); }
.role { margin-top: 10px; max-width: 52ch; color: var(--color-ink-2) !important; }
.detail dl { margin: 0; }
.detail dl div { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-block: 12px; border-top: 1px solid color-mix(in oklab, currentColor 22%, transparent); font-size: var(--text-sm); }
.detail dt { opacity: 0.78; }
.detail dd { margin: 0; text-align: right; font-weight: 500; color: var(--color-ink); }
@keyframes rise { from { opacity: 0; transform: translateY(8px); } }

@media (prefers-reduced-motion: reduce) { .beam, .hub.glow::before { animation: none; } .hub.glow::before { opacity: 0; } }

/* Narrow screens: the board becomes a vertical path, with a dot sliding down each connector. */
@media (max-width: 760px) {
  .board { aspect-ratio: auto; container-type: normal; display: flex; flex-direction: column; align-items: stretch; gap: 0; }
  .wires { display: none; }
  .end, .node, .hub { position: static; width: auto !important; height: auto !important; }
  .end, .node { flex-direction: row; justify-content: flex-start; text-align: left; gap: 14px; padding: 14px 16px; }
  .end { border: 1px dashed var(--color-rule-2); border-radius: 20px; }
  .end b, .node b { font-size: 0.9375rem; }
  .end small, .node small { max-width: none; font-size: 0.75rem; }
  .end > b, .node > b { display: block; }
  .tile { width: 48px; height: 48px; }
  .row .tile { width: 40px; height: 40px; }
  .txt b { font-size: 0.9375rem; } .txt small { font-size: 0.75rem; }
  .row { min-height: 64px; padding-block: 10px; }
  .hub { padding: 12px; }
  .node.gc { margin-top: 20px; }
  .drop { display: block; position: relative; align-self: center; width: 2px; height: 28px; background: var(--color-rule-2); overflow: hidden; }
  .drop::after { content: ''; position: absolute; left: 0; top: -10px; width: 2px; height: 10px; border-radius: 2px; background: var(--color-accent); animation: slide 1.6s var(--ease-out) infinite; }
  @keyframes slide { to { top: 100%; } }
  .detail { grid-template-columns: minmax(0, 1fr); }
  .end, .node { display: grid; grid-template-columns: auto minmax(0, 1fr); grid-template-rows: auto auto; column-gap: 14px; row-gap: 2px; align-items: center; }
  .end .tile, .node .tile { grid-row: 1 / span 2; }
  .end > b, .end > small, .node > b, .node > small { grid-column: 2; }
}
</style>
