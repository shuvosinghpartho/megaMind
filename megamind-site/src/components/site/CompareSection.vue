<script setup lang="ts">
import { ref } from 'vue'
import { comparison } from '@/content/project'
import { t, tr } from '@/i18n'
const cols = [
  { key: 'megamind', label: () => 'MEGAMIND' },
  { key: 'fineTuning', label: () => t('Fine-tuning', 'ফাইন-টিউনিং') },
  { key: 'rpa', label: () => t('Scripted RPA', 'স্ক্রিপ্টেড RPA') },
  { key: 'vlm', label: () => t('Cloud vision AI', 'ক্লাউড ভিশন AI') },
] as const

// Phones compare MEGAMIND with one alternative at a time.
const rivals = cols.filter((c) => c.key !== 'megamind')
const rival = ref<(typeof rivals)[number]['key']>('fineTuning')
</script>

<template>
  <section id="compare" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('Compared', 'তুলনা') }}</p>
        <h2 v-html="t('How it <em>differs</em>', 'কোথায় <em>আলাদা</em>')" />
      </div>
      <div v-reveal="100" class="scroll canvas" tabindex="0" role="region" aria-label="Comparison">
        <table>
          <thead>
            <tr><td /><th v-for="c in cols" :key="c.key" scope="col" :class="{ us: c.key === 'megamind' }"><span v-if="c.key === 'megamind'" class="tag">{{ t('Ours', 'আমাদের') }}</span>{{ c.label() }}</th></tr>
          </thead>
          <tbody>
            <tr v-for="(r, n) in comparison" :key="n">
              <th scope="row">{{ tr(r.aspect) }}</th>
              <td v-for="c in cols" :key="c.key" :class="{ us: c.key === 'megamind' }">{{ tr(r[c.key]) }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="phone">
        <div class="seg" role="group" aria-label="MEGAMIND vs">
          <button v-for="c in rivals" :key="c.key" :aria-pressed="rival === c.key" @click="rival = c.key">{{ c.label() }}</button>
        </div>
        <ul class="card">
          <li v-for="(r, n) in comparison" :key="n">
            <h3>{{ tr(r.aspect) }}</h3>
            <dl>
              <div class="us"><dt>MEGAMIND</dt><dd>{{ tr(r.megamind) }}</dd></div>
              <div><dt>{{ rivals.find((c) => c.key === rival)!.label() }}</dt><dd>{{ tr(r[rival]) }}</dd></div>
            </dl>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.scroll { overflow-x: auto; padding: 10px; }
table { width: 100%; min-width: 760px; border-collapse: separate; border-spacing: 0; text-align: left; font-size: var(--text-sm); }
th, td { padding: 18px 20px; vertical-align: top; transition: background-color var(--dur-fast) var(--ease-out); }
thead th { font: 500 var(--text-sm) var(--font-display); vertical-align: bottom; color: var(--color-muted); }
thead th.us { color: var(--tint-sage-ink); }
thead th .tag { display: flex; width: fit-content; margin-bottom: 8px; }
tbody th { font: 400 var(--text-md)/1.25 var(--font-serif); color: var(--color-ink); }
td { color: var(--color-muted); border-top: 1px dashed var(--color-rule-2); }
tbody th { border-top: 1px dashed var(--color-rule-2); }
tbody tr:hover > * { background: color-mix(in oklab, var(--color-paper-3) 70%, transparent); }
/* MEGAMIND's column is a sage strip that grows from the top when the table scrolls in. */
.us { position: relative; background: var(--tint-sage); color: var(--tint-sage-ink); font-weight: 500; }
td.us { border-top-color: color-mix(in oklab, var(--tint-sage-ink) 25%, transparent); }
thead th.us { border-radius: 18px 18px 0 0; }
tbody tr:last-child td.us { border-radius: 0 0 18px 18px; }
tbody tr:hover > .us { background: color-mix(in oklab, var(--tint-sage) 80%, var(--color-accent) 12%); }
td.us::before { content: ''; display: inline-block; width: 6px; height: 6px; margin: 0 9px 2px 0; border-radius: 50%; background: var(--color-accent); }
.scroll.reveal:not(.is-in) .us { background: transparent; }
.us { transition: background-color 900ms var(--ease-out) 500ms; }
.phone { display: none; }
@media (max-width: 720px) {
  .scroll { display: none; }
  .phone { display: block; }
  .seg { position: sticky; top: calc(var(--hdr-h) + 8px); z-index: 2; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 4px; padding: 4px; margin-bottom: 12px; border-radius: 18px; background: var(--color-paper-2); border: 1px solid var(--color-rule); }
  .seg button { min-height: 44px; padding: 4px; border: 0; border-radius: 14px; background: transparent; color: var(--color-muted); font: 500 var(--text-xs)/1.25 var(--font-display); cursor: pointer; }
  .seg button[aria-pressed='true'] { background: var(--color-paper-3); color: var(--color-ink); box-shadow: var(--shadow-sm); }
  ul { list-style: none; margin: 0; padding: 4px 16px; border-radius: 24px; }
  li { padding-block: 16px; }
  li + li { border-top: 1px dashed var(--color-rule-2); }
  h3 { font: 400 var(--text-lg)/1.2 var(--font-serif); margin-bottom: 10px; }
  dl { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; margin: 0; }
  dl div { padding: 10px 12px; border-radius: 14px; border: 1px dashed var(--color-rule-2); }
  dl .us { border-color: transparent; border-radius: 14px; }
  dl .us::before { content: none; }
  dt { font: 500 0.6875rem/1 var(--font-mono); letter-spacing: 0.06em; text-transform: uppercase; color: inherit; opacity: 0.7; margin-bottom: 6px; }
  dd { margin: 0; font-size: var(--text-xs); }
}
</style>
