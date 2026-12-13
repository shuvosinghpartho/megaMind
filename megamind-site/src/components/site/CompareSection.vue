<script setup lang="ts">
import { ref } from 'vue'
import { comparison } from '@/content/project'
const cols = [
  { key: 'megamind', label: 'MEGAMIND' },
  { key: 'fineTuning', label: 'Fine-tuning' },
  { key: 'rpa', label: 'Scripted RPA' },
  { key: 'vlm', label: 'Cloud vision model' },
] as const

// Phones compare MEGAMIND with one alternative at a time.
const rivals = cols.filter((c) => c.key !== 'megamind')
const rival = ref<(typeof rivals)[number]['key']>('fineTuning')
</script>

<template>
  <section id="compare" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>How the design differs</h2>
        <p class="sec-sub">The MEGAMIND column describes design goals, not measured results.</p>
      </div>
      <div v-reveal="100" class="scroll card" tabindex="0" role="region" aria-label="Comparison table">
        <table>
          <thead>
            <tr><td /><th v-for="c in cols" :key="c.key" scope="col" :class="{ us: c.key === 'megamind' }">{{ c.label }}</th></tr>
          </thead>
          <tbody>
            <tr v-for="r in comparison" :key="r.aspect">
              <th scope="row">{{ r.aspect }}</th>
              <td v-for="c in cols" :key="c.key" :class="{ us: c.key === 'megamind' }">{{ r[c.key] }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="phone">
        <div class="seg" role="group" aria-label="Compare MEGAMIND with">
          <button v-for="c in rivals" :key="c.key" :aria-pressed="rival === c.key" @click="rival = c.key">{{ c.label }}</button>
        </div>
        <ul class="card">
          <li v-for="r in comparison" :key="r.aspect">
            <h3>{{ r.aspect }}</h3>
            <dl>
              <div class="us"><dt>MEGAMIND</dt><dd>{{ r.megamind }}</dd></div>
              <div><dt>{{ rivals.find((c) => c.key === rival)!.label }}</dt><dd>{{ r[rival] }}</dd></div>
            </dl>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.scroll { overflow-x: auto; }
table { width: 100%; min-width: 720px; border-collapse: collapse; text-align: left; font-size: var(--text-sm); }
th, td { padding: 18px 20px; vertical-align: top; }
thead th { font-weight: 600; }
tbody tr { border-top: 1px solid var(--color-rule); }
tbody th { font-weight: 500; }
td { color: var(--color-muted); }
.us { background: var(--color-accent-soft); color: var(--color-ink); font-weight: 500; }
.phone { display: none; }
@media (max-width: 720px) {
  .scroll { display: none; }
  .phone { display: block; }
  .seg { position: sticky; top: calc(var(--hdr-h) + 8px); z-index: 2; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; margin-bottom: 12px; border-radius: 16px; background: var(--color-paper-2); border: 1px solid var(--color-rule); }
  .seg button { min-height: 44px; padding: 4px; border: 0; border-radius: 12px; background: transparent; color: var(--color-muted); font: 500 var(--text-xs)/1.25 var(--font-display); cursor: pointer; }
  .seg button[aria-pressed='true'] { background: var(--color-paper-3); color: var(--color-ink); box-shadow: var(--shadow-sm); }
  ul { list-style: none; margin: 0; padding: 4px 16px; }
  li { padding-block: 16px; }
  li + li { border-top: 1px solid var(--color-rule); }
  h3 { font-size: var(--text-md); margin-bottom: 10px; }
  dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 0; }
  dl div { padding: 10px 12px; border-radius: 12px; border: 1px solid var(--color-rule); }
  dl .us { border-color: transparent; }
  dt { font-size: 0.75rem; color: var(--color-muted); margin-bottom: 4px; }
  dd { margin: 0; font-size: var(--text-xs); }
}
</style>
