<script setup lang="ts">
import { problems } from '@/content/project'
</script>

<template>
  <section id="why" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>Most UI agents forget, break or bloat</h2>
        <p class="sec-sub">A new task costs a retrain, a redesign breaks the script and memory only grows. MEGAMIND is designed around those three failures.</p>
      </div>
      <dl>
        <div v-for="(p, i) in problems" :key="p.id" v-reveal="i * 120" class="row lantern">
          <dt>{{ p.title }}</dt>
          <dd class="bad">{{ p.problem }}</dd>
          <dd class="fix">{{ p.response }}</dd>
        </div>
      </dl>
    </div>
  </section>
</template>

<style scoped>
dl { margin: 0; border-top: 1px solid var(--color-rule-2); }
.row { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 4fr) minmax(0, 5fr); gap: 32px; padding-block: 24px; border-bottom: 1px solid var(--color-rule); }
dt { font-weight: 500; font-size: var(--text-lg); line-height: 1.35; }
dd { margin: 0; }
.bad { color: var(--color-muted); }
.fix { color: var(--color-ink); padding-left: 16px; position: relative; }
.fix::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 2px; background: var(--color-accent); transform-origin: top; transition: transform 900ms var(--ease-out) 500ms; }
.row.reveal:not(.is-in) .fix::before { transform: scaleY(0); }
@media (max-width: 800px) { .row { grid-template-columns: minmax(0, 1fr); gap: 12px; } }
</style>
