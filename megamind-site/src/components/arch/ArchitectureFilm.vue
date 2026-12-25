<script setup lang="ts">
/** A code-drawn film of the eight pipeline stages: the camera travels from station to station. */
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { RotateCcw, Maximize2, Minimize2 } from 'lucide-vue-next'
import { stages } from '@/content/project'
import { t, tr } from '@/i18n'

const DURATION = 2500
const W = 200
const H = 170
// Stations snake left to right, then right to left.
const spots = stages.map((_, i) => ({ x: i < 4 ? 20 + i * 240 : 20 + (7 - i) * 240, y: i < 4 ? 20 : 340 }))

const root = ref<HTMLElement | null>(null)
const index = ref(0)
const progress = ref(0)
const playing = ref(false)
const narrow = ref(false)
const size = ref({ w: 0, h: 0 })
const full = ref(false)
const canFull = ref(false)
const view = ref({ x: 0, y: 0, w: 960, h: 530 })
const viewBox = computed(() => `${view.value.x} ${view.value.y} ${view.value.w} ${view.value.h}`)

let reduced = false
let frame = 0
let last = 0
let io: IntersectionObserver | null = null
let ro: ResizeObserver | null = null
let touched = false

function target() {
  const sp = spots[index.value]!
  const cw = size.value.w || 960
  const ch = size.value.h || 540
  // Scale the view so a station fills about half of whichever side of the screen is tighter.
  const k = Math.max(W / 0.5 / cw, H / 0.5 / ch)
  const w = cw * k
  const h = ch * k
  // The title sits at the top and the controls at the bottom, so the station stays in the middle band.
  const x = sp.x + W / 2 - w / 2
  const y = sp.y + H / 2 - h / 2
  return { x, y, w, h }
}

function loop(now: number) {
  const dt = Math.min(64, now - (last || now))
  last = now
  const t = target()
  const k = reduced ? 1 : 1 - Math.exp(-dt / 120)
  const v = view.value
  view.value = { x: v.x + (t.x - v.x) * k, y: v.y + (t.y - v.y) * k, w: v.w + (t.w - v.w) * k, h: v.h + (t.h - v.h) * k }
  if (playing.value) {
    progress.value += dt / DURATION
    if (progress.value >= 1) {
      progress.value = 0
      index.value = (index.value + 1) % stages.length
    }
  }
  frame = requestAnimationFrame(loop)
}

function seek(i: number) {
  touched = true
  index.value = i
  progress.value = 0
}
let swipeX = 0
let swipeY = 0
function onTouchStart(e: TouchEvent) {
  swipeX = e.touches[0]!.clientX
  swipeY = e.touches[0]!.clientY
}
function onTouchEnd(e: TouchEvent) {
  const dx = e.changedTouches[0]!.clientX - swipeX
  if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(e.changedTouches[0]!.clientY - swipeY)) return
  seek(Math.min(stages.length - 1, Math.max(0, index.value + (dx < 0 ? 1 : -1))))
}
function restart() {
  seek(0)
  playing.value = true
}

watch(index, () => reduced && (view.value = target()))

function toggleFull() {
  if (document.fullscreenElement) document.exitFullscreen()
  else root.value?.requestFullscreen?.()
}
const onFull = () => (full.value = document.fullscreenElement === root.value)

onMounted(() => {
  canFull.value = !!document.fullscreenEnabled
  document.addEventListener('fullscreenchange', onFull)
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ro = new ResizeObserver(([e]) => {
    narrow.value = (e?.contentRect.width ?? 999) < 640
    size.value = { w: e?.contentRect.width ?? 0, h: e?.contentRect.height ?? 0 }
  })
  io = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame)
    if (!e?.isIntersecting) {
      playing.value = false
      return
    }
    last = 0
    frame = requestAnimationFrame(loop)
    if (!touched && !reduced) playing.value = true
  }, { threshold: 0.35 })
  if (root.value) {
    ro.observe(root.value)
    io.observe(root.value)
  }
})
onUnmounted(() => {
  document.removeEventListener('fullscreenchange', onFull)
  cancelAnimationFrame(frame)
  io?.disconnect()
  ro?.disconnect()
})
</script>

<template>
  <div ref="root" class="film">
    <svg @touchstart.passive="onTouchStart" @touchend.passive="onTouchEnd" :viewBox="viewBox" preserveAspectRatio="xMidYMid meet" role="img" :aria-label="`${index + 1} / 8, ${tr(stages[index]!.name)}: ${tr(stages[index]!.text)}`">
      <path class="rail" d="M120 105H840C930 105 930 425 840 425H120" />
      <path class="rail live" pathLength="100" :style="{ strokeDashoffset: 100 - ((index + progress) / 8) * 100 }" d="M120 105H840C930 105 930 425 840 425H120" />
      <g v-for="(s, i) in stages" :key="s.id" :transform="`translate(${spots[i]!.x} ${spots[i]!.y})`">
        <g class="station" :class="[s.id, { on: i === index }]" @click="seek(i)">
          <rect class="plate" :width="W" :height="H" rx="18" />
          <text class="title" x="16" y="28">{{ tr(s.name) }}</text>

          <g v-if="s.id === 'observe'">
            <rect class="soft" x="24" y="44" width="152" height="102" rx="8" />
            <rect class="ink" x="36" y="58" width="60" height="6" rx="3" /><rect class="ink" x="36" y="72" width="100" height="6" rx="3" />
            <rect class="accent" x="112" y="116" width="50" height="18" rx="5" />
            <path class="cursor" d="M0 0v20l5-5 4 9 5-2-4-9h7z" />
            <circle class="rec" cx="162" cy="58" r="5" />
          </g>

          <g v-else-if="s.id === 'perceive'">
            <rect class="soft" x="24" y="44" width="152" height="102" rx="8" />
            <rect class="ink" x="40" y="62" width="24" height="24" rx="6" /><rect class="ink" x="112" y="112" width="48" height="18" rx="5" /><rect class="ink" x="88" y="66" width="68" height="14" rx="4" />
            <rect class="box b1" x="34" y="56" width="36" height="36" rx="4" /><rect class="box b2" x="106" y="106" width="60" height="30" rx="4" /><rect class="box b3" x="82" y="60" width="80" height="26" rx="4" />
            <rect class="scan" x="26" y="46" width="3" height="98" />
          </g>

          <g v-else-if="s.id === 'buffer'">
            <g v-for="(a, n) in [t('open folder', 'ফোল্ডার খোলা'), t('log in', 'লগ ইন'), t('attach', 'জোড়া'), t('publish', 'পাবলিশ')]" :key="a" class="chip-row" :style="{ animationDelay: `${n * 180}ms` }">
              <rect class="soft" x="30" :y="42 + n * 28" width="140" height="22" rx="7" />
              <text class="small" x="42" :y="57 + n * 28">{{ a }}</text>
            </g>
          </g>

          <g v-else-if="s.id === 'verify'">
            <g v-for="(c, n) in [t('Repetition', 'পুনরাবৃত্তি'), t('Cohesion', 'সামঞ্জস্য'), t('Relevance', 'প্রাসঙ্গিকতা'), t('Persistence', 'স্থায়িত্ব')]" :key="c">
              <text class="small" x="54" :y="58 + n * 27">{{ c }}</text>
              <circle class="soft" cx="34" :cy="54 + n * 27" r="9" />
              <path class="tick" pathLength="1" :style="{ animationDelay: `${220 + n * 270}ms` }" :d="`M29 ${54 + n * 27}l4 4 7-8`" />
            </g>
          </g>

          <g v-else-if="s.id === 'consolidate'">
            <path class="edge grow" pathLength="1" d="M100 62V84H60V106M100 84H140V106M140 106V128" />
            <rect class="ink" x="76" y="42" width="48" height="22" rx="7" />
            <rect class="soft pop p1" x="36" y="104" width="48" height="24" rx="7" /><rect class="accent pop p2" x="116" y="94" width="48" height="24" rx="7" /><rect class="soft pop p3" x="116" y="128" width="48" height="24" rx="7" />
          </g>

          <g v-else-if="s.id === 'reuse'">
            <rect class="soft" x="28" y="46" width="60" height="24" rx="7" /><rect class="soft" x="112" y="46" width="60" height="24" rx="7" />
            <path class="edge flow" d="M58 70C58 100 100 90 100 114M142 70C142 100 100 90 100 114" />
            <rect class="accent" x="66" y="114" width="68" height="28" rx="8" />
            <text class="on-accent" x="100" y="133">{{ t('Log in', 'লগ ইন') }}</text>
            <text class="count" x="140" y="120">×2</text>
          </g>

          <g v-else-if="s.id === 'prune'">
            <path class="edge" d="M100 62V84H60V106" /><path class="edge cut" d="M100 84H140V106" />
            <rect class="ink" x="76" y="42" width="48" height="22" rx="7" />
            <rect class="accent" x="36" y="106" width="48" height="26" rx="7" />
            <g class="falling"><rect class="soft" x="116" y="106" width="48" height="26" rx="7" /><text class="small mid" x="140" y="123">×0</text></g>
          </g>

          <g v-else>
            <rect class="soft" x="24" y="44" width="152" height="102" rx="8" />
            <g v-for="n in 3" :key="n"><rect class="ink press" :style="{ animationDelay: `${n * 320}ms` }" x="40" :y="42 + n * 28" width="84" height="18" rx="5" /></g>
            <path class="cursor run" d="M0 0v20l5-5 4 9 5-2-4-9h7z" />
          </g>
        </g>
      </g>
    </svg>

    <div class="controls glass">
      <div class="caption" aria-live="polite">
        <b>{{ tr(stages[index]!.name) }}</b>
        <span>{{ tr(stages[index]!.text) }}</span>
      </div>
      <button class="round quiet" aria-label="Restart" @click="restart"><RotateCcw :size="16" /></button>
      <button v-if="canFull" class="round quiet" :aria-label="full ? t('Exit full screen', 'ফুল স্ক্রিন বন্ধ') : t('Full screen', 'ফুল স্ক্রিন')" @click="toggleFull"><Minimize2 v-if="full" :size="16" /><Maximize2 v-else :size="16" /></button>
      <div class="chapters">
        <button v-for="(s, i) in stages" :key="s.id" :aria-label="tr(s.name)" :aria-current="i === index" @click="seek(i)">
          <i :style="{ transform: `scaleX(${i < index ? 1 : i === index ? Math.max(progress, 0.04) : 0})` }" />
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Light theme: the film is a sheet of paper on the drawing board, not a dark screen. */
[data-theme='light'] .film {
  --stage-bg: #f6f3e8; --stage-glow: #e6efe0; --stage-plate: #fffdf6; --stage-soft: #e3eddf; --stage-shape: #7c9b88;
  --stage-ink: #17382a; --stage-dim: rgb(23 56 42 / 0.74); --stage-line: rgb(23 56 42 / 0.16); --stage-hi: #2f7a4f; --stage-glass: rgb(255 253 246 / 0.82);
  background: radial-gradient(rgb(20 54 38 / 0.15) 1px, transparent 1.3px) 0 0 / 22px 22px, linear-gradient(160deg, #e6efe0, #f6f3e8 65%);
  }
[data-theme='light'] .film .plate { filter: drop-shadow(0 10px 16px rgb(20 54 38 / 0.12)); }
[data-theme='light'] .film .cursor { fill: var(--stage-ink); stroke: #fff; }
[data-theme='light'] .film .edge, [data-theme='light'] .film .tick { stroke: #3d8a5c; }
[data-theme='light'] .film .accent { fill: #a9d3b4; }
[data-theme='light'] .film .round.quiet { background: rgb(23 56 42 / 0.08); }
.film { position: absolute; inset: 0; overflow: hidden; background: radial-gradient(80% 90% at 70% 10%, var(--stage-glow), var(--stage-bg) 70%); }
.film > svg { display: block; width: 100%; height: 100%; }
.rail { fill: none; stroke: var(--stage-line); stroke-width: 3; }
.rail.live { stroke: var(--stage-hi); stroke-dasharray: 100; }
.station { cursor: pointer; opacity: 0.45; transition: opacity 240ms var(--ease-out); }
.station.on { opacity: 1; }
.plate { fill: var(--stage-plate); stroke: var(--stage-line); }
.on .plate { stroke: var(--stage-hi); stroke-width: 1.5; }
.title { font: 500 15px var(--font-display); fill: var(--stage-ink); }
.small { font: 500 11px var(--font-display); fill: var(--stage-ink); }
.mid { text-anchor: middle; }
.soft { fill: var(--stage-soft); }
.ink { fill: var(--stage-shape); }
.accent { fill: #8cc29e; }
.on-accent { font: 600 12px var(--font-display); fill: #132018; text-anchor: middle; }
.count { font: 500 12px var(--font-mono); fill: var(--stage-hi); }
.edge { fill: none; stroke: #8cc29e; stroke-width: 2; }
.box { fill: none; stroke: var(--stage-hi); stroke-width: 2; opacity: 0; }
.cursor { fill: #fff6e8; stroke: var(--stage-bg); transform: translate(60px, 80px); }
.rec { fill: #e8705c; }
.scan { fill: var(--stage-hi); opacity: 0; }
.tick { fill: none; stroke: #8cc29e; stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1; }

/* Each station performs only while the camera is on it. */
.on .cursor { animation: click 1.2s var(--ease-out) infinite; }
@keyframes click { 0% { transform: translate(50px, 70px); } 55%, 80% { transform: translate(134px, 122px); } 65% { transform: translate(134px, 122px) scale(0.8); } 100% { transform: translate(50px, 70px); } }
.on .rec { animation: blink 0.6s steps(2) infinite; }
@keyframes blink { 50% { opacity: 0.2; } }
.on .scan { animation: scan 1s linear infinite; }
@keyframes scan { 0% { opacity: 0.9; transform: translateX(0); } 100% { opacity: 0.9; transform: translateX(146px); } }
.box { transform-box: fill-box; transform-origin: center; }
.on .box { animation: found 250ms var(--ease-out) forwards; }
.on .b1 { animation-delay: 220ms; } .on .b3 { animation-delay: 540ms; } .on .b2 { animation-delay: 760ms; }
@keyframes found { from { opacity: 0; transform: scale(1.5); } to { opacity: 1; } }
.on .chip-row { animation: slide 280ms var(--ease-out) both; }
@keyframes slide { from { opacity: 0; transform: translateX(-30px); } }
.on .tick { animation: draw 200ms var(--ease-out) both; }
.on .grow { stroke-dasharray: 1; animation: draw 0.65s var(--ease-out) both; }
.grow { stroke-dasharray: none; }
@keyframes draw { from { stroke-dashoffset: 1; } }
.pop { transform-box: fill-box; transform-origin: center; }
.on .pop { animation: pop 300ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
.on .p1 { animation-delay: 360ms; } .on .p2 { animation-delay: 500ms; } .on .p3 { animation-delay: 680ms; }
@keyframes pop { from { opacity: 0; transform: scale(0.3); } }
.flow { stroke-dasharray: 6 6; }
.on .flow { animation: flow 320ms linear infinite; }
@keyframes flow { to { stroke-dashoffset: -12; } }
.on .falling { animation: fall 1.2s 400ms var(--ease-in) forwards; }
@keyframes fall { to { transform: translateY(60px); opacity: 0; } }
.on .cut { stroke-dasharray: 4 6; animation: fade 0.65s 220ms forwards; }
@keyframes fade { to { opacity: 0; } }
.on .press { animation: press 320ms both; }
@keyframes press { 40% { fill: #8cc29e; } 100% { fill: #8cc29e; } }
.on .run { animation: run 1.1s 140ms var(--ease-out) both; }
@keyframes run { from { transform: translate(150px, 50px); } 30% { transform: translate(100px, 76px); } 60% { transform: translate(100px, 104px); } to { transform: translate(100px, 132px); } }

.controls { position: absolute; left: max(16px, calc(50% - 560px)); right: max(16px, calc(50% - 560px)); bottom: 20px; display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 8px 16px; align-items: center; padding: 12px 16px; border-radius: 22px; color: var(--stage-ink); --glass-tint: var(--stage-glass); --glass-edge: var(--stage-line); }
.caption { display: grid; line-height: 1.4; }
.caption b { font-weight: 600; font-size: var(--text-md); }
.caption span { font-size: var(--text-sm); color: var(--stage-dim); }
.round { width: 44px; height: 44px; display: grid; place-items: center; border: 0; border-radius: 50%; background: var(--stage-ink); color: var(--stage-bg); cursor: pointer; }
.round.quiet { background: color-mix(in oklab, var(--stage-ink) 12%, transparent); color: var(--stage-ink); }
.chapters { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(8, 1fr); gap: 4px; }
.chapters button { height: 44px; padding: 20px 0; background: none; border: 0; cursor: pointer; }
.chapters button::before { content: ''; display: block; height: 4px; border-radius: 2px; background: color-mix(in oklab, var(--stage-ink) 18%, transparent); }
.chapters i { display: block; height: 4px; margin-top: -4px; border-radius: 2px; background: var(--stage-hi); transform-origin: left; }
@media (max-width: 700px) {
  .film > svg { touch-action: pan-y; }
  .controls { left: 10px; right: 10px; bottom: calc(var(--tabbar-h, 0px) + 12px); grid-template-columns: minmax(0, 1fr) auto auto; padding: 10px 12px; }
  .caption span { font-size: var(--text-xs); }
}
:fullscreen .controls { bottom: 28px; }
</style>
