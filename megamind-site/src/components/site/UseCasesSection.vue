<script setup lang="ts">
import { ref } from 'vue'
import { useCases } from '@/content/project'

const active = ref(0)
</script>

<template>
  <section id="usecases" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>Where this is headed</h2>
        <p class="sec-sub">The kinds of work the design is aimed at. None of these are available yet.</p>
      </div>
      <div class="layout">
        <div v-reveal class="list">
          <button v-for="(u, i) in useCases" :key="u.id" :class="{ on: active === i }" :aria-pressed="active === i" @click="active = i">
            {{ u.title }}
          </button>
          <a href="#contact">Follow the project</a>
        </div>
        <div v-reveal="150" class="detail glass" aria-live="polite">
          <Transition name="page" mode="out-in">
          <div :key="active">
          <h4>The problem</h4>
          <p class="prob">{{ useCases[active]!.problem }}</p>
          <h4>What MEGAMIND is designed to do</h4>
          <p>{{ useCases[active]!.approach }}</p>
          </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px; align-items: start; }
.list { display: grid; gap: 4px; justify-items: stretch; }
button {
  text-align: left; padding: 12px 16px; cursor: pointer;
  font: 500 var(--text-md)/1.4 var(--font-display); color: var(--color-muted);
  background: transparent; border: 1px solid transparent; border-radius: var(--radius-pill);
  transition: background-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out);
}
button:hover { color: var(--color-ink); }
button:hover { transform: translateX(4px); }
button { transition-property: background-color, color, transform !important; }
.page-enter-active, .page-leave-active { transition: opacity 260ms var(--ease-out), transform 260ms var(--ease-out); }
.page-enter-from { opacity: 0; transform: translateY(14px); }
.page-leave-to { opacity: 0; transform: translateY(-10px); }
button.on { color: var(--color-ink); background: var(--color-paper-3); border-color: var(--color-rule); }
a { padding: 12px 16px; color: var(--color-accent); font-weight: 500; font-size: var(--text-sm); text-underline-offset: 3px; }
.detail { border-radius: 24px; padding: 32px; min-height: 320px; }
h4 { font-size: var(--text-xs); color: var(--color-muted); margin-bottom: 8px; }
.detail p { color: var(--color-ink); font: 400 var(--text-xl)/1.4 var(--font-serif); }
.detail p.prob { color: var(--color-muted); margin-bottom: 32px; }
@media (max-width: 900px) { .layout { grid-template-columns: minmax(0, 1fr); gap: 24px; } .detail { padding: 24px; } .detail p { font-size: var(--text-lg); } }
@media (max-width: 640px) {
  .layout { gap: 12px; }
  .list { display: flex; overflow-x: auto; gap: 8px; margin-inline: calc(-1 * var(--pad)); padding-inline: var(--pad); scrollbar-width: none; }
  .list button, .list a { flex: none; display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--color-rule-2); font-size: var(--text-sm); white-space: nowrap; }
  .list button:hover { transform: none; }
  .list button.on { background: var(--color-ink); border-color: var(--color-ink); color: var(--color-paper); }
  .detail { min-height: 0; padding: 20px; }
}
</style>
