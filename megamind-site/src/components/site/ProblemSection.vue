<script setup lang="ts">
import { ArrowDown } from 'lucide-vue-next'
import { problems } from '@/content/project'
import { t, tr } from '@/i18n'

// Each failure keeps one colour, so the three cards read as three different problems.
const tones = ['rose', 'peach', 'lilac']
</script>

<template>
  <section id="why" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('Why MEGAMIND', 'কেন MEGAMIND') }}</p>
        <h2 v-html="t('Other agents <em>forget, break, bloat</em>', 'অন্য এজেন্ট <em>ভোলে, ভাঙে, ফোলে</em>')" />
      </div>
      <div class="cases swipe">
        <article v-for="(p, i) in problems" :key="p.id" v-reveal="i * 140" class="case card" :class="`t-${tones[i % tones.length]}`">
          <header>
            <span class="tag">{{ t('Others', 'অন্যরা') }}</span>
            <h3>{{ tr(p.title) }}</h3>
          </header>
          <p class="bad"><span>{{ tr(p.problem) }}</span></p>
          <i class="link" aria-hidden="true"><ArrowDown :size="16" :stroke-width="1.75" /></i>
          <div class="fix tint-sage">
            <b class="mono">MEGAMIND</b>
            <p>{{ tr(p.response) }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.cases { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; align-items: stretch; }
.case { --c: var(--stroke-rose); --bg: var(--tint-rose); --ink: var(--tint-rose-ink); display: flex; flex-direction: column; padding: 8px; border-radius: 26px; transition: transform var(--dur-normal) var(--ease-out), box-shadow var(--dur-normal) var(--ease-out); }
.t-peach { --c: var(--stroke-peach); --bg: var(--tint-peach); --ink: var(--tint-peach-ink); }
.t-lilac { --c: var(--stroke-lilac); --bg: var(--tint-lilac); --ink: var(--tint-lilac-ink); }
.case:hover { transform: translateY(-4px); box-shadow: inset 0 1px 0 #fff, var(--pop); }
header { padding: 18px 18px 6px; border-radius: 20px 20px 0 0; background: var(--bg); color: var(--ink); }
header .tag { border-color: color-mix(in oklab, var(--c) 55%, transparent); background: transparent; color: var(--ink); }
h3 { margin-top: 14px; font: 400 var(--text-xl)/1.2 var(--font-serif); letter-spacing: -0.01em; }
.bad { margin: 0; padding: 4px 18px 26px; background: var(--bg); color: var(--ink); font-size: var(--text-sm); }
/* The old way gets struck through by a hand-drawn line when the card scrolls in. */
.bad span { background: linear-gradient(var(--c), var(--c)) 0 58% / 0% 1.5px no-repeat; transition: background-size 900ms var(--ease-out) 600ms; }
.case.is-in .bad span { background-size: 100% 1.5px; }
.link { position: relative; z-index: 1; align-self: center; width: 34px; height: 34px; margin: -17px 0; display: grid; place-items: center; border-radius: 50%; background: var(--color-paper-3); border: 1px dashed var(--c); color: var(--c); box-shadow: var(--hair); }
.link svg { animation: drip 2.4s var(--ease-out) infinite; }
.fix { flex: 1; padding: 30px 18px 20px; border-radius: 0 0 20px 20px; transform-origin: top; transition: transform 700ms var(--ease-out) 800ms, opacity 500ms 800ms; }
.case.reveal:not(.is-in) .fix { opacity: 0; transform: translateY(10px) scaleY(0.9); }
.mono { display: block; margin-bottom: 8px; font: 600 0.6875rem/1 var(--font-mono); letter-spacing: 0.1em; color: var(--color-accent); }
.fix p { color: var(--tint-sage-ink); font-size: var(--text-sm); }
@keyframes drip { 0%, 100% { transform: translateY(-2px); opacity: 0.6; } 50% { transform: translateY(2px); opacity: 1; } }
@media (max-width: 960px) { .cases { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) { .link svg { animation: none; } .bad span { background-size: 100% 1.5px; } }
</style>
