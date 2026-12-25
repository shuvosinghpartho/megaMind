<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { roadmap } from '@/content/project'
import { t, tr, num } from '@/i18n'

const tones = ['sky', 'lilac', 'sage']
</script>

<template>
  <section id="roadmap" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('Roadmap', 'রোডম্যাপ') }}</p>
        <h2 v-html="t('Eight steps, <em>all done</em>', 'আট ধাপ, <em>সব সম্পন্ন</em>')" />
      </div>
      <div class="phases swipe">
        <article v-for="(p, i) in roadmap" :key="i" v-reveal="i * 140" class="phase card" :class="`tint-${tones[i % tones.length]}`">
          <b class="big" aria-hidden="true">{{ i + 1 }}</b>
          <header><span class="tag">{{ tr(p.phase) }}</span><h3>{{ tr(p.title) }}</h3></header>
          <ol>
            <li v-for="(s, k) in p.steps" :key="s.n" :style="{ '--k': i * 3 + k }">
              <span class="dot" aria-hidden="true"><Check :size="14" :stroke-width="2.4" /></span>
              <div>
                <small>{{ num(s.n) }}</small>
                <b>{{ tr(s.name) }}</b>
              </div>
            </li>
          </ol>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.phases { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; align-items: stretch; }
.phase { position: relative; overflow: hidden; padding: 26px; border-radius: 26px; transition: transform var(--dur-normal) var(--ease-out); }
.phase:hover { transform: translateY(-4px); }
/* A big serif numeral sits behind each phase like a page number. */
.big { position: absolute; right: 14px; top: -18px; font: 400 9rem/1 var(--font-serif); font-style: italic; color: currentColor; opacity: 0.08; pointer-events: none; }
header { position: relative; margin-bottom: 22px; }
h3 { margin-top: 14px; font: 400 var(--text-xl)/1.2 var(--font-serif); color: var(--color-ink); }
.tag { color: inherit; border-color: color-mix(in oklab, currentColor 45%, transparent); background: transparent; }
ol { position: relative; list-style: none; margin: 0; padding: 0; }
li { position: relative; display: grid; grid-template-columns: 28px minmax(0, 1fr); gap: 14px; padding-bottom: 22px; }
li:last-child { padding-bottom: 0; }
/* The line between steps draws itself downward, one step after the other. */
li:not(:last-child)::before { content: ''; position: absolute; left: 13px; top: 30px; bottom: 2px; width: 2px; background: color-mix(in oklab, currentColor 40%, transparent); border-radius: 2px; transform-origin: top; transition: transform 600ms var(--ease-out) calc(500ms + var(--k) * 140ms); }
.phase.reveal:not(.is-in) li::before { transform: scaleY(0); }
.dot { width: 28px; height: 28px; display: grid; place-items: center; border-radius: 50%; background: var(--color-accent); color: var(--color-accent-ink); box-shadow: 0 0 0 4px color-mix(in oklab, var(--color-paper-3) 70%, transparent); transition: transform 500ms cubic-bezier(.3, 1.6, .5, 1) calc(400ms + var(--k) * 140ms); }
.phase.reveal:not(.is-in) .dot { transform: scale(0); }
small { display: block; font: 500 0.6875rem/1 var(--font-mono); letter-spacing: 0.08em; text-transform: uppercase; opacity: 0.75; margin-bottom: 4px; }
li b { font-weight: 600; font-size: var(--text-sm); color: var(--color-ink); }
li p { margin-top: 2px; font-size: var(--text-xs); color: color-mix(in oklab, var(--color-ink) 68%, transparent); }
@media (max-width: 900px) { .phases { grid-template-columns: minmax(0, 1fr); } }
@media (prefers-reduced-motion: reduce) { .dot, li::before { transition: none; } }
</style>
