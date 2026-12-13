<script setup lang="ts">
/** Tune the four proposed thresholds and see which observed clusters would be promoted. */
import { computed, reactive } from 'vue'
import { Check, X } from 'lucide-vue-next'
import { checks } from '@/content/project'

const limits = reactive({ reps: 3, cohesion: 0.7, relevance: 0.6, days: 2 })
const sliders = [
  { key: 'reps', check: 0, min: 1, max: 8, step: 1, format: (v: number) => `${v} times` },
  { key: 'cohesion', check: 1, min: 0.2, max: 0.95, step: 0.05, format: (v: number) => v.toFixed(2) },
  { key: 'relevance', check: 2, min: 0.2, max: 1, step: 0.05, format: (v: number) => v.toFixed(2) },
  { key: 'days', check: 3, min: 0, max: 10, step: 1, format: (v: number) => `${v} days` },
] as const

const samples = [
  { name: 'Log in to the portal', reps: 6, cohesion: 0.92, relevance: 0.9, days: 6 },
  { name: 'Publish a post', reps: 4, cohesion: 0.84, relevance: 0.8, days: 3 },
  { name: 'Aimless scrolling', reps: 7, cohesion: 0.3, relevance: 0.25, days: 8 },
  { name: 'A mistyped password', reps: 1, cohesion: 0.9, relevance: 0.75, days: 0 },
  { name: 'Five clicks in one minute', reps: 5, cohesion: 0.8, relevance: 0.7, days: 0 },
]
const results = computed(() => samples.map((s) => {
  const passed = [s.reps >= limits.reps, s.cohesion >= limits.cohesion, s.relevance >= limits.relevance, s.days >= limits.days]
  return { ...s, passed, promoted: passed.every(Boolean) }
}))
</script>

<template>
  <div class="lab card">
    <div class="dials">
      <label v-for="s in sliders" :key="s.key">
        <span class="head"><b>{{ checks[s.check]!.name }}</b><output>{{ s.format(limits[s.key]) }}</output></span>
        <span class="q">{{ checks[s.check]!.question }}</span>
        <input v-model.number="limits[s.key]" type="range" :min="s.min" :max="s.max" :step="s.step" />
        <code>{{ checks[s.check]!.param }}</code>
      </label>
    </div>
    <div class="out">
      <ul aria-live="polite">
        <li v-for="r in results" :key="r.name" :class="{ yes: r.promoted }">
          <span class="name">{{ r.name }}</span>
          <span class="marks">
            <span v-for="(ok, i) in r.passed" :key="i" :class="{ ok }" :title="`${checks[i]!.name}: ${ok ? 'passed' : 'failed'}`" :aria-label="`${checks[i]!.name} ${ok ? 'passed' : 'failed'}`" role="img">
              <Check v-if="ok" :size="13" /><X v-else :size="13" />
            </span>
          </span>
          <span class="verdict">{{ r.promoted ? 'Saved to long-term' : 'Stays in short-term' }}</span>
        </li>
      </ul>
      <p>Sample observations, to show how the gate is meant to decide. The thresholds are still open design questions.</p>
    </div>
  </div>
</template>

<style scoped>
.lab { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); overflow: hidden; }
.dials { padding: 24px; display: grid; gap: 20px; border-right: 1px solid var(--color-rule); }
label { display: grid; gap: 4px; }
.head { display: flex; justify-content: space-between; font-size: var(--text-md); }
b { font-weight: 600; }
output { font: 500 var(--text-sm) var(--font-mono); color: var(--color-ember); }
.q { font-size: var(--text-xs); color: var(--color-muted); }
input { width: 100%; height: 28px; accent-color: var(--color-accent); cursor: pointer; }
code { font-size: 0.75rem; color: var(--color-muted); }
.out { padding: 24px; display: flex; flex-direction: column; gap: 16px; }
ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
li { display: grid; grid-template-columns: minmax(0, 1fr) auto 150px; gap: 16px; align-items: center; padding: 14px 16px; border-radius: 14px; border: 1px solid var(--color-rule); transition: background-color var(--dur-normal) var(--ease-out), transform var(--dur-normal) var(--ease-out); }
li.yes { background: var(--color-accent-soft); transform: translateX(6px); }
.name { font-weight: 500; font-size: var(--text-sm); }
.marks { display: flex; gap: 4px; }
.marks > span { width: 22px; height: 22px; display: grid; place-items: center; border-radius: 50%; background: var(--color-bad-soft); color: var(--color-bad); }
.marks > span.ok { background: var(--color-paper-3); color: var(--color-accent); }
.verdict { font-size: var(--text-xs); color: var(--color-muted); text-align: right; }
.yes .verdict { color: var(--color-accent); font-weight: 600; }
p { font-size: var(--text-xs); color: var(--color-muted); }
@media (max-width: 900px) { .lab { grid-template-columns: minmax(0, 1fr); } .dials { border-right: 0; border-bottom: 1px solid var(--color-rule); } }
@media (max-width: 520px) { li { grid-template-columns: minmax(0, 1fr); gap: 8px; } .verdict { text-align: left; } .out, .dials { padding: 16px; } }
</style>
