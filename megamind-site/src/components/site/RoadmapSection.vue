<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { roadmap, stateLabel } from '@/content/project'
</script>

<template>
  <section id="roadmap" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>Eight steps, three phases</h2>
        <p class="sec-sub">Where the project stands, in the order it is being built.</p>
      </div>
      <div class="phases swipe">
        <article v-for="(p, i) in roadmap" :key="p.phase" v-reveal="i * 120" class="phase card">
          <header><h3>{{ p.title }}</h3><span>{{ p.phase }}</span></header>
          <ol>
            <li v-for="s in p.steps" :key="s.n" :class="s.state">
              <span class="dot" aria-hidden="true"><Check v-if="s.state === 'done'" :size="14" /><template v-else>{{ s.n }}</template></span>
              <div>
                <b>{{ s.name }}</b>
                <p>{{ s.text }}</p>
                <em>{{ stateLabel[s.state] }}</em>
              </div>
            </li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.phases { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; align-items: stretch; }
.phase { padding: 24px; }
header { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 20px; }
header span { font: 400 var(--text-xs) var(--font-mono); color: var(--color-muted); white-space: nowrap; }
ol { list-style: none; margin: 0; padding: 0; }
li { position: relative; display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 12px; padding-bottom: 20px; }
li:not(:last-child)::before { content: ''; position: absolute; left: 13px; top: 28px; bottom: 0; width: 2px; background: var(--color-rule-2); }
.dot { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; border: 1.5px dashed var(--color-rule-2); font: 500 0.75rem var(--font-mono); color: var(--color-muted); }
.done .dot { background: var(--color-accent); border: 0; color: var(--color-accent-ink); }
.now .dot { border: 2px solid var(--color-ember); color: var(--color-ember); }
b { font-weight: 600; font-size: var(--text-sm); }
p { font-size: var(--text-xs); color: var(--color-muted); }
em { display: inline-block; margin-top: 6px; font-style: normal; font-size: 0.75rem; font-weight: 500; color: var(--color-muted); }
.now em { color: var(--color-warn); }
.done em { color: var(--color-accent); }
@media (max-width: 900px) { .phases { grid-template-columns: minmax(0, 1fr); } }
</style>
