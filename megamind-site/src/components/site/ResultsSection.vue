<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import CountUp from './CountUp.vue'
import { evaluationMetrics, comparisonRows } from '@/content/megamind'

const headline = ['mAP@0.5', 'Backward Transfer', 'Task Success Rate', 'Memory Footprint']
  .map((m) => evaluationMetrics.find((e) => e.metric === m)!)
</script>

<template>
  <section id="results" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>Results</h2>
        <p class="sec-sub">Built to keep learning while staying small enough for a laptop</p>
      </div>

      <dl class="kpis">
        <div v-for="(k, i) in headline" :key="k.metric" v-reveal="i * 100" class="lantern">
          <dt>{{ k.metric }}</dt>
          <dd class="fig"><CountUp :value="k.result" /></dd>
          <dd class="desc">{{ k.description }}</dd>
        </div>
      </dl>

      <div v-reveal class="tbl-wrap card">
        <table>
          <thead>
            <tr><th>Capability</th><th>Fine-tuning</th><th>Classic RPA</th><th>Cloud VLM</th><th class="us">MEGAMIND</th></tr>
          </thead>
          <tbody>
            <tr v-for="r in comparisonRows" :key="r.aspect">
              <th scope="row">{{ r.aspect }}</th>
              <td>{{ r.fineTuning }}</td>
              <td>{{ r.rpa }}</td>
              <td>{{ r.cloudVLM }}</td>
              <td class="us"><Check :size="16" :stroke-width="1.5" />{{ r.megamind }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<style scoped>
.kpis { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); margin: 0 0 48px; border-block: 1px solid var(--color-rule-2); }
.kpis > div { padding: 24px; display: flex; flex-direction: column; gap: 8px; }
.kpis > div:first-child { padding-left: 0; }
.kpis > div + div { border-left: 1px solid var(--color-rule); }
dt { font-size: var(--text-sm); font-weight: 500; }
dd { margin: 0; }
.fig { font: 400 3rem/1 var(--font-serif); font-variant-numeric: tabular-nums; letter-spacing: -0.02em; }
.desc { font-size: var(--text-xs); color: var(--color-muted); }
.tbl-wrap { overflow-x: auto; }
tbody tr { transition: background-color var(--dur-normal) var(--ease-out); }
tbody tr:hover { background: var(--color-paper-2); }
table { width: 100%; min-width: 860px; border-collapse: collapse; font-size: var(--text-sm); }
th, td { padding: 16px; text-align: left; vertical-align: top; border-bottom: 1px solid var(--color-rule); }
thead th { font-weight: 500; font-size: var(--text-xs); color: var(--color-muted); }
tbody th { font-weight: 500; width: 18%; }
td { color: var(--color-muted); }
tbody tr:last-child > * { border-bottom: 0; }
.us { background: var(--color-accent-soft); color: var(--color-ink); }
thead th.us { color: var(--color-accent); }
td.us svg { display: inline; vertical-align: -3px; margin-right: 8px; color: var(--color-accent); }
@media (max-width: 900px) {
  .kpis { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .kpis > div:nth-child(3) { border-left: 0; padding-left: 0; }
  .kpis > div:nth-child(n + 3) { border-top: 1px solid var(--color-rule); }
}
</style>
