<script setup lang="ts">
/** The architecture as a map. Pick a module to see its job, inputs, outputs and status. */
import { computed, ref } from 'vue'
import { modules, stateLabel } from '@/content/project'

const pos: Record<string, { x: number; y: number }> = {
  encoder: { x: 24, y: 40 }, stm: { x: 264, y: 40 }, gate: { x: 504, y: 40 },
  ltm: { x: 504, y: 220 }, root: { x: 264, y: 220 }, gc: { x: 24, y: 220 },
}
const links = [
  { d: 'M184 80H264', from: 'encoder', to: 'stm' },
  { d: 'M424 80H504', from: 'stm', to: 'gate' },
  { d: 'M584 120V220', from: 'gate', to: 'ltm' },
  { d: 'M504 260H424', from: 'ltm', to: 'root' },
  { d: 'M584 300V344H104V300', from: 'ltm', to: 'gc' },
]
const active = ref('encoder')
const current = computed(() => modules.find((m) => m.id === active.value)!)
</script>

<template>
  <div class="map">
    <div class="board">
      <svg viewBox="0 0 688 364" aria-hidden="true">
        <path v-for="l in links" :key="l.d" :d="l.d" class="link" :class="{ lit: l.from === active || l.to === active }" />
      </svg>
      <button
        v-for="m in modules" :key="m.id" class="node" :class="[m.state, { on: active === m.id }]"
        :style="{ left: `${(pos[m.id]!.x / 688) * 100}%`, top: `${(pos[m.id]!.y / 364) * 100}%` }"
        :aria-pressed="active === m.id" @click="active = m.id"
      >
        <b>{{ m.name }}</b>
        <span><i />{{ stateLabel[m.state] }}</span>
      </button>
    </div>

    <div class="info glass" aria-live="polite">
      <h3>{{ current.name }}</h3>
      <p>{{ current.role }}</p>
      <dl>
        <div><dt>Takes in</dt><dd>{{ current.input }}</dd></div>
        <div><dt>Gives out</dt><dd>{{ current.output }}</dd></div>
        <div><dt>Status</dt><dd>{{ stateLabel[current.state] }}</dd></div>
      </dl>
    </div>
  </div>
</template>

<style scoped>
.map { display: grid; grid-template-columns: minmax(0, 8fr) minmax(0, 4fr); gap: 16px; align-items: stretch; }
.board { position: relative; aspect-ratio: 688 / 364; align-self: center; }
svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.link { fill: none; stroke: var(--color-rule-2); stroke-width: 2; stroke-dasharray: 5 7; animation: flow 1.2s linear infinite; }
.link.lit { stroke: var(--color-ember); stroke-width: 3; }
@keyframes flow { to { stroke-dashoffset: -12; } }
.node { position: absolute; width: 23.26%; height: 21.98%; display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 4px; padding: 4px 8px; cursor: pointer; text-align: center; background: var(--color-paper-3); border: 1px solid var(--color-rule-2); border-radius: 16px; color: var(--color-ink); box-shadow: var(--shadow-sm); font: inherit; transition: transform var(--dur-normal) var(--ease-out), background-color var(--dur-normal) var(--ease-out); }
.node:hover { transform: translateY(-3px); }
.node b { font-weight: 600; font-size: clamp(0.75rem, 1.4vw, 0.95rem); line-height: 1.2; }
.node span { display: inline-flex; align-items: center; gap: 6px; font-size: 0.75rem; color: var(--color-muted); }
.node i { width: 7px; height: 7px; border-radius: 50%; border: 1.5px solid currentColor; }
.node.now i { background: var(--color-ember); border-color: var(--color-ember); }
.node.on { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); transform: translateY(-3px); box-shadow: var(--shadow-md); }
.node.on span { color: inherit; }
.info { padding: 24px; border-radius: var(--radius-lg); display: flex; flex-direction: column; gap: 12px; }
.info h3 { font: 400 var(--text-2xl)/1.15 var(--font-serif); }
.info p { color: var(--color-ink-2); }
dl { margin: auto 0 0; }
dl div { display: flex; justify-content: space-between; gap: 16px; padding-block: 8px; border-top: 1px solid var(--color-rule); font-size: var(--text-sm); }
dt { color: var(--color-muted); }
dd { margin: 0; text-align: right; font-weight: 500; }
@media (max-width: 900px) { .map { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 620px) {
  .board { aspect-ratio: auto; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
  svg { display: none; }
  .node { position: static; width: auto; height: auto; min-height: 64px; }
  .node b { font-size: 0.875rem; }
}
</style>
