<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import { faq } from '@/content/project'
import { t, tr } from '@/i18n'
</script>

<template>
  <section id="faq" class="section section--alt">
    <div class="wrap split">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('FAQ', 'প্রশ্নোত্তর') }}</p>
        <h2 v-html="t('Quick <em>answers</em>', 'দ্রুত <em>উত্তর</em>')" />
      </div>
      <div class="list">
        <details v-for="(f, i) in faq" :key="i" v-reveal="i * 80" :open="i === 0">
          <summary><i class="q">{{ String(i + 1).padStart(2, '0') }}</i><span>{{ tr(f.question) }}</span><Plus :size="16" :stroke-width="1.5" class="plus" /></summary>
          <p>{{ tr(f.answer) }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.list { display: grid; gap: 10px; }
details { border-radius: 22px; border: 1px solid var(--color-rule); background: var(--color-paper-3); box-shadow: var(--hair); interpolate-size: allow-keywords; transition: background-color 300ms, box-shadow 300ms, border-color 300ms; }
details:hover { box-shadow: var(--lift); }
details[open] { background: var(--tint-sage); border-color: color-mix(in oklab, var(--tint-sage-ink) 22%, transparent); box-shadow: var(--lift); }
details::details-content { height: 0; overflow: hidden; transition: height 350ms var(--ease-out), content-visibility 350ms allow-discrete; }
details[open]::details-content { height: auto; }
summary { list-style: none; cursor: pointer; display: flex; align-items: center; gap: 14px; padding: 18px 20px; font: 400 var(--text-lg)/1.3 var(--font-serif); }
summary > span { flex: 1; }
summary::-webkit-details-marker { display: none; }
.q { font: 500 0.6875rem/1 var(--font-mono); font-style: normal; letter-spacing: 0.08em; color: var(--color-accent); opacity: 0.8; }
.plus { flex-shrink: 0; display: grid; color: var(--color-accent); transition: transform var(--dur-normal) cubic-bezier(.3, 1.6, .5, 1); }
details[open] .plus { transform: rotate(135deg); }
details p { padding: 0 20px 20px 54px; color: var(--tint-sage-ink); }
details:not([open]) p { color: var(--color-muted); }
@media (max-width: 640px) { details p { padding-left: 20px; } .q { display: none; } }
</style>
