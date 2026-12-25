<script setup lang="ts">
import { ref } from 'vue'
import { useCases } from '@/content/project'
import { t, tr } from '@/i18n'

const active = ref(0)
const tones = ['sky', 'peach', 'lilac', 'rose', 'sage']
</script>

<template>
  <section id="usecases" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('Use cases', 'ব্যবহার') }}</p>
        <h2 v-html="t('Where it <em>pays off</em>', 'যেখানে <em>কাজে লাগে</em>')" />
      </div>
      <div class="layout">
        <div v-reveal class="list">
          <button
            v-for="(u, i) in useCases" :key="u.id" :class="[`t-${tones[i % tones.length]}`, { on: active === i }]"
            :aria-pressed="active === i" @click="active = i"
          >
            <i class="no">{{ String(i + 1).padStart(2, '0') }}</i>{{ tr(u.title) }}
          </button>
          <a href="#get">{{ t('Get MEGAMIND', 'MEGAMIND নিন') }}</a>
        </div>
        <div v-reveal="150" class="detail card" :class="`t-${tones[active % tones.length]}`" aria-live="polite">
          <Transition name="page" mode="out-in">
            <div :key="active">
              <div class="prob">
                <span class="tag">{{ t('Today', 'আজ') }}</span>
                <p>{{ tr(useCases[active]!.problem) }}</p>
              </div>
              <div class="sol">
                <span class="tag">MEGAMIND</span>
                <p>{{ tr(useCases[active]!.approach) }}</p>
              </div>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.layout { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 40px; align-items: start; }
.t-sky { --c: var(--stroke-sky); --bg: var(--tint-sky); --ink: var(--tint-sky-ink); }
.t-peach { --c: var(--stroke-peach); --bg: var(--tint-peach); --ink: var(--tint-peach-ink); }
.t-lilac { --c: var(--stroke-lilac); --bg: var(--tint-lilac); --ink: var(--tint-lilac-ink); }
.t-rose { --c: var(--stroke-rose); --bg: var(--tint-rose); --ink: var(--tint-rose-ink); }
.t-sage { --c: var(--color-accent); --bg: var(--tint-sage); --ink: var(--tint-sage-ink); }
.list { display: grid; gap: 8px; justify-items: stretch; }
button {
  display: flex; align-items: center; gap: 14px; text-align: left; padding: 14px 18px; cursor: pointer;
  font: 400 var(--text-lg)/1.3 var(--font-serif); color: var(--color-muted);
  background: transparent; border: 1px dashed var(--color-rule-2); border-radius: 18px;
  transition: background-color var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out), border-color var(--dur-fast);
}
.no { font: 500 0.6875rem/1 var(--font-mono); font-style: normal; letter-spacing: 0.08em; color: var(--c); opacity: 0.7; }
button:hover { color: var(--ink); background: color-mix(in oklab, var(--bg) 60%, transparent); transform: translateX(4px); }
/* The chosen use case is filled with its colour and a small arrow slides out of it. */
button.on { color: var(--ink); background: var(--bg); border: 1px solid color-mix(in oklab, var(--c) 40%, transparent); box-shadow: var(--lift); transform: translateX(8px); }
button.on::after { content: '→'; margin-left: auto; font: 400 1.1rem var(--font-mono); color: var(--c); animation: nudge 1.6s var(--ease-out) infinite; }
@keyframes nudge { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(5px); } }
a { padding: 12px 18px; color: var(--color-accent); font-weight: 500; font-size: var(--text-sm); text-underline-offset: 3px; }
.page-enter-active, .page-leave-active { transition: opacity 260ms var(--ease-out), transform 260ms var(--ease-out); }
.page-enter-from { opacity: 0; transform: translateY(14px); }
.page-leave-to { opacity: 0; transform: translateY(-10px); }
.detail { padding: 8px; border-radius: 28px; min-height: 340px; transition: border-color 400ms; }
.detail > div { display: grid; gap: 8px; }
.prob, .sol { padding: 22px 24px; border-radius: 20px; }
.prob { background: var(--bg); color: var(--ink); }
.prob .tag { border-color: color-mix(in oklab, var(--c) 55%, transparent); background: transparent; color: var(--ink); }
.sol { background: var(--tint-sage); color: var(--tint-sage-ink); }
.detail p { margin-top: 12px; font: 400 var(--text-xl)/1.4 var(--font-serif); }
.prob p { font-size: var(--text-lg); opacity: 0.85; }
@media (max-width: 900px) { .layout { grid-template-columns: minmax(0, 1fr); gap: 24px; } .detail p { font-size: var(--text-lg); } }
@media (max-width: 640px) {
  .layout { gap: 12px; }
  .list { display: flex; overflow-x: auto; gap: 8px; margin-inline: calc(-1 * var(--pad)); padding-inline: var(--pad); scrollbar-width: none; }
  .list button, .list a { flex: none; display: inline-flex; align-items: center; min-height: 44px; padding: 0 16px; border-radius: 999px; font: 500 var(--text-sm) var(--font-display); white-space: nowrap; }
  .list button:hover, .list button.on { transform: none; }
  .list button.on::after, .no { display: none; }
  .detail { min-height: 0; }
  .prob, .sol { padding: 18px; }
}
@media (prefers-reduced-motion: reduce) { button.on::after { animation: none; } }
</style>
