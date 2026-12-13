<script setup lang="ts">
/** All 100 classes on one board, with a detection box that hops from icon to icon. */
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-vue-next'
import { iconClasses } from '@/content/icons'

const STEP = 1100
const total = iconClasses.length
const index = ref(15) // camera
const current = computed(() => iconClasses[index.value]!)
const paused = ref(false)
const hovering = ref(false)
const root = ref<HTMLElement | null>(null)
let visible = false
let timer = 0
let io: IntersectionObserver | null = null

const show = (i: number) => (index.value = (i + total) % total)

function tick() {
  // A stride that shares no factor with 100 visits every class while jumping around the board.
  if (visible && !paused.value && !hovering.value) show(index.value + 37)
}

onMounted(() => {
  paused.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  timer = window.setInterval(tick, STEP)
  io = new IntersectionObserver(([e]) => (visible = !!e?.isIntersecting), { threshold: 0.2 })
  if (root.value) io.observe(root.value)
})
onUnmounted(() => {
  clearInterval(timer)
  io?.disconnect()
})
</script>

<template>
  <div ref="root" class="scanner card">
    <header>
      <h3>The {{ total }} icon classes</h3>
      <div class="controls">
        <button aria-label="Previous class" @click="paused = true; show(index - 1)"><ChevronLeft :size="18" /></button>
        <button :aria-label="paused ? 'Play the scan' : 'Pause the scan'" @click="paused = !paused">
          <Play v-if="paused" :size="16" /><Pause v-else :size="16" />
        </button>
        <button aria-label="Next class" @click="paused = true; show(index + 1)"><ChevronRight :size="18" /></button>
      </div>
    </header>

    <div class="body">
      <figure class="finder">
        <div class="view">
          <i class="scan" aria-hidden="true" />
          <div :key="index" class="target">
            <span class="tag">{{ current.name }}</span>
            <component :is="current.icon" class="subject" :stroke-width="1.25" aria-hidden="true" />
            <i v-for="c in ['tl', 'tr', 'bl', 'br']" :key="c" class="corner" :class="c" aria-hidden="true" />
          </div>
        </div>
        <figcaption :aria-live="paused ? 'polite' : 'off'">
          <b>Class {{ index + 1 }} of {{ total }}<span class="sr">: {{ current.name }}</span></b>
          <span>An illustration of detection, not live inference</span>
        </figcaption>
      </figure>

      <div class="board" aria-hidden="true" @pointerleave="hovering = false">
        <span class="cursor" :style="{ transform: `translate(${(index % 10) * 100}%, ${Math.floor(index / 10) * 100}%)` }" />
        <span
          v-for="(c, i) in iconClasses" :key="c.name" class="tile" :class="{ on: i === index }" :title="c.name"
          :style="{ '--d': `${((i % 10) + Math.floor(i / 10)) * 35}ms` }"
          @pointerenter="hovering = true; show(i)" @click="show(i)"
        >
          <component :is="c.icon" :stroke-width="1.5" />
        </span>
      </div>
      <ul class="sr">
        <li v-for="c in iconClasses" :key="c.name">{{ c.name }}</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.scanner { padding: clamp(16px, 3vw, 32px); min-width: 0; }
header { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px; }
h3 { font: 400 var(--text-2xl)/1.15 var(--font-serif); }
.controls { display: flex; gap: 6px; position: relative; z-index: 1; }
.controls button { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; border: 1px solid var(--color-rule-2); background: var(--color-paper-3); color: var(--color-ink); cursor: pointer; transition: background-color var(--dur-fast) var(--ease-out); }
.controls button:hover { background: var(--color-paper-2); }
.body { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: clamp(16px, 2.5vw, 28px); align-items: stretch; }

.finder { margin: 0; display: flex; flex-direction: column; gap: 12px; position: relative; z-index: 1; }
.view {
  position: relative; flex: 1; min-height: 260px; display: grid; place-items: center; overflow: hidden; border-radius: 22px;
  background:
    radial-gradient(var(--color-rule-2) 1px, transparent 1.5px) 0 0 / 18px 18px,
    radial-gradient(closest-side, var(--lamp), transparent),
    var(--color-paper-2);
}
.scan { position: absolute; left: 0; right: 0; top: 0; height: 90px; background: linear-gradient(transparent, color-mix(in srgb, var(--color-ember) 22%, transparent)); border-bottom: 2px solid var(--color-ember); animation: scan 2.2s var(--ease-out) infinite; }
@keyframes scan { from { transform: translateY(-100px); } 80%, to { transform: translateY(440px); } }
.target { position: relative; display: grid; place-items: center; width: 168px; height: 168px; }
.subject { width: 96px; height: 96px; color: var(--color-ink); animation: arrive 420ms cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes arrive { from { opacity: 0; transform: scale(0.6) rotate(-8deg); } }
.corner { position: absolute; width: 26px; height: 26px; border: 3px solid var(--color-accent); animation: snap 460ms var(--ease-out); }
.tl { left: 0; top: 0; border-right: 0; border-bottom: 0; border-radius: 10px 0 0 0; --x: -18px; --y: -18px; }
.tr { right: 0; top: 0; border-left: 0; border-bottom: 0; border-radius: 0 10px 0 0; --x: 18px; --y: -18px; }
.bl { left: 0; bottom: 0; border-right: 0; border-top: 0; border-radius: 0 0 0 10px; --x: -18px; --y: 18px; }
.br { right: 0; bottom: 0; border-left: 0; border-top: 0; border-radius: 0 0 10px 0; --x: 18px; --y: 18px; }
@keyframes snap { from { opacity: 0; transform: translate(var(--x), var(--y)); } }
.tag { position: absolute; left: 0; bottom: calc(100% + 6px); padding: 3px 10px; border-radius: 6px; background: var(--color-accent); color: var(--color-accent-ink); font: 500 var(--text-xs) var(--font-mono); white-space: nowrap; animation: tag 300ms var(--ease-out) 140ms both; }
@keyframes tag { from { opacity: 0; transform: translateY(6px); } }
figcaption { display: grid; }
figcaption b { font-weight: 600; font-variant-numeric: tabular-nums; }
figcaption > span { font-size: var(--text-xs); color: var(--color-muted); }

.board { position: relative; z-index: 1; display: grid; grid-template-columns: repeat(10, minmax(0, 1fr)); align-content: center; }
.cursor { position: absolute; left: 0; top: 0; width: 10%; height: 10%; border: 2px solid var(--color-accent); border-radius: 12px; pointer-events: none; transition: transform 500ms cubic-bezier(0.34, 1.25, 0.64, 1); box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-accent) 16%, transparent); }
/* A visited tile cools down slowly, leaving a short trail behind the box. */
.tile { aspect-ratio: 1; display: grid; place-items: center; border-radius: 12px; color: var(--color-muted); cursor: pointer; transition: background-color 2.4s var(--ease-out), color 2.4s var(--ease-out), opacity 500ms var(--ease-out) var(--d), transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--d); }
.tile svg { width: 52%; height: 52%; transition: transform 300ms var(--ease-out); }
.tile.on { background: var(--color-accent-soft); color: var(--color-accent); transition-duration: 120ms, 120ms, 500ms, 500ms; }
.tile.on svg { transform: scale(1.3); }
.scanner.reveal:not(.is-in) .tile { opacity: 0; transform: scale(0.3); }
.sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; margin: 0; padding: 0; }

@media (max-width: 900px) { .body { grid-template-columns: minmax(0, 1fr); } .view { flex: none; height: 260px; } }
@media (max-width: 520px) { h3 { font-size: var(--text-xl); } .cursor, .tile { border-radius: 8px; } .tile svg { width: 60%; height: 60%; } }
</style>
