<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{ ys: number[]; xs: [string, string]; title: string; note: string }>()

const W = 400
const H = 150
const pad = { l: 8, r: 8, t: 12, b: 10 }
// Round the axis to tidy numbers: a step of 10, or 20 when the range is wide.
const step = computed(() => (Math.ceil((Math.max(...props.ys) + 2) / 10) * 10 - Math.max(0, Math.floor((Math.min(...props.ys) - 3) / 10) * 10) > 60 ? 20 : 10))
const lo = computed(() => Math.max(0, Math.floor((Math.min(...props.ys) - 3) / step.value) * step.value))
const hi = computed(() => Math.min(100, Math.ceil((Math.max(...props.ys) + 2) / step.value) * step.value))
const pts = computed(() =>
  props.ys.map((y, i) => {
    const x = pad.l + (i / Math.max(1, props.ys.length - 1)) * (W - pad.l - pad.r)
    const yy = pad.t + (1 - (y - lo.value) / (hi.value - lo.value)) * (H - pad.t - pad.b)
    return [x, yy] as const
  }),
)
const line = computed(() => pts.value.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '))
const area = computed(() => `${line.value} L${pts.value.at(-1)![0]} ${H - pad.b} L${pts.value[0]![0]} ${H - pad.b} Z`)
const best = computed(() => props.ys.indexOf(Math.max(...props.ys)))
const grid = computed(() => {
  const out: { y: number; label: string }[] = []
  for (let v = lo.value; v <= hi.value; v += step.value) {
    out.push({ y: pad.t + (1 - (v - lo.value) / (hi.value - lo.value)) * (H - pad.t - pad.b), label: `${Math.round(v)}` })
  }
  return out
})
const id = `g${Math.random().toString(36).slice(2, 8)}`
</script>

<template>
  <figure class="curve">
    <figcaption><b>{{ title }}</b><span>{{ note }}</span></figcaption>
    <div class="plot">
      <ul class="axis" aria-hidden="true"><li v-for="g in grid" :key="g.label" :style="{ top: `${(g.y / H) * 100}%` }">{{ g.label }}</li></ul>
      <svg :viewBox="`0 0 ${W} ${H}`" preserveAspectRatio="none" role="img" :aria-label="`${title}. Starts at ${ys[0]} and ends at ${ys.at(-1)}, best ${Math.max(...ys)}.`">
        <defs>
          <linearGradient :id="id" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--color-accent)" stop-opacity="0.28" />
            <stop offset="1" stop-color="var(--color-accent)" stop-opacity="0" />
          </linearGradient>
        </defs>
        <line v-for="g in grid" :key="g.label" :x1="pad.l" :x2="W - pad.r" :y1="g.y" :y2="g.y" class="grid" vector-effect="non-scaling-stroke" />
        <path :d="area" :fill="`url(#${id})`" />
        <path :d="line" class="line" vector-effect="non-scaling-stroke" />
      </svg>
      <i class="dot" :style="{ left: `${(pts[best]![0] / W) * 100}%`, top: `${(pts[best]![1] / H) * 100}%` }"><em>{{ Math.max(...ys) }}</em></i>
    </div>
    <p class="x"><span>{{ xs[0] }}</span><span>{{ xs[1] }}</span></p>
  </figure>
</template>

<style scoped>
.curve { margin: 0; }
figcaption { display: grid; gap: 2px; margin-bottom: 12px; }
figcaption b { font: 600 var(--text-sm)/1.3 var(--font-display); color: var(--color-ink); }
figcaption span { font-size: 0.75rem; color: var(--color-muted); }
.plot { position: relative; height: 150px; margin-left: 28px; }
svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.grid { stroke: var(--color-rule); stroke-width: 1; stroke-dasharray: 3 4; }
.line { fill: none; stroke: var(--color-accent); stroke-width: 2.25; stroke-linecap: round; stroke-linejoin: round; }
/* The whole plot is revealed from left to right. */
svg { animation: reveal 1.3s var(--ease-out) both; }
.axis { position: absolute; left: -28px; inset-block: 0; margin: 0; padding: 0; list-style: none; width: 22px; font: 400 0.6875rem/1 var(--font-mono); color: var(--color-muted); }
.axis li { position: absolute; right: 0; transform: translateY(-50%); }
.dot { position: absolute; width: 10px; height: 10px; margin: -5px 0 0 -5px; border-radius: 50%; background: var(--color-paper-3); border: 2px solid var(--color-accent); }
.dot em { position: absolute; bottom: 14px; left: 50%; transform: translateX(-50%); padding: 2px 6px; border-radius: 6px; background: var(--color-accent); color: var(--color-paper); font: 500 0.6875rem/1.2 var(--font-mono); font-style: normal; white-space: nowrap; }
.x { display: flex; justify-content: space-between; max-width: none; margin: 8px 0 0 28px; font: 400 0.6875rem/1 var(--font-mono); color: var(--color-muted); }
@keyframes reveal { from { clip-path: inset(-10% 100% -10% 0); } to { clip-path: inset(-10% -2% -10% 0); } }
@media (prefers-reduced-motion: reduce) { svg { animation: none; } }
</style>
