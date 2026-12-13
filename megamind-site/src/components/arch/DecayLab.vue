<script setup lang="ts">
/** How an unused graph edge fades until it is removed. */
import { computed, ref } from 'vue'

const DAYS = 60
const FLOOR = 0.2
const halfLife = ref(14)
const idle = ref(10)
const weight = (d: number) => 0.5 ** (d / halfLife.value)
const x = (d: number) => 44 + (d / DAYS) * 540
const y = (w: number) => 196 - w * 176
const curve = computed(() => Array.from({ length: DAYS + 1 }, (_, d) => `${d ? 'L' : 'M'}${x(d).toFixed(1)} ${y(weight(d)).toFixed(1)}`).join(''))
const removedAt = computed(() => Math.ceil(halfLife.value * Math.log2(1 / FLOOR)))
const alive = computed(() => weight(idle.value) >= FLOOR)
</script>

<template>
  <div class="lab card">
    <svg viewBox="0 0 600 230" role="img" :aria-label="`Edge weight after ${idle} idle days is ${weight(idle).toFixed(2)}`">
      <g class="grid"><path v-for="w in [0, 0.5, 1]" :key="w" :d="`M44 ${y(w)}H584`" /></g>
      <text v-for="w in [0, 0.5, 1]" :key="w" class="axis end" x="36" :y="y(w) + 4">{{ w }}</text>
      <text v-for="d in [0, 15, 30, 45, 60]" :key="d" class="axis" :x="x(d)" y="214">{{ d }}</text>
      <text class="axis" x="314" y="229">days without use</text>
      <path class="floor" :d="`M44 ${y(FLOOR)}H584`" />
      <text class="axis end" x="584" :y="y(FLOOR) - 6">removal threshold</text>
      <path class="curve" :d="curve" />
      <path class="guide" :d="`M${x(idle)} 196V${y(weight(idle))}`" />
      <circle class="dot" :class="{ dead: !alive }" :cx="x(idle)" :cy="y(weight(idle))" r="7" />
    </svg>
    <div class="dials">
      <label><span>Days unused <output>{{ idle }}</output></span><input v-model.number="idle" type="range" min="0" :max="DAYS" /></label>
      <label><span>Half-life <output>{{ halfLife }} days</output></span><input v-model.number="halfLife" type="range" min="3" max="25" /></label>
      <p aria-live="polite">Weight <b>{{ weight(idle).toFixed(2) }}</b>. {{ alive ? `The edge stays, and would be removed after ${removedAt} idle days.` : 'The edge has been removed.' }}</p>
      <p class="note">Illustrative curve. The real decay schedule is not decided yet.</p>
    </div>
  </div>
</template>

<style scoped>
.lab { display: grid; grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); gap: 24px; align-items: center; padding: 24px; }
svg { display: block; width: 100%; }
.grid path { stroke: var(--color-rule); }
.axis { font: 400 12px var(--font-display); fill: var(--color-muted); text-anchor: middle; }
.axis.end { text-anchor: end; }
.floor { stroke: var(--color-bad); stroke-width: 1.5; stroke-dasharray: 4 5; }
.curve { fill: none; stroke: var(--color-accent); stroke-width: 2.5; }
.guide { stroke: var(--color-rule-2); }
.dot { fill: var(--color-accent); stroke: var(--color-paper-3); stroke-width: 2; }
.dot.dead { fill: var(--color-bad); }
.dials { display: grid; gap: 16px; }
label { display: grid; gap: 4px; font-weight: 500; font-size: var(--text-sm); }
label span { display: flex; justify-content: space-between; }
output { font-family: var(--font-mono); color: var(--color-ember); }
input { width: 100%; height: 28px; accent-color: var(--color-accent); }
p { font-size: var(--text-sm); color: var(--color-ink-2); min-height: 3.2em; }
.note { font-size: var(--text-xs); color: var(--color-muted); min-height: 0; }
@media (max-width: 900px) { .lab { grid-template-columns: minmax(0, 1fr); padding: 16px; } }
@media (max-width: 640px) { .axis { font-size: 20px; } }
</style>
