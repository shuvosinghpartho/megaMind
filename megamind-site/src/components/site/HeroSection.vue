<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Check, RotateCcw, Github } from 'lucide-vue-next'
import { repo } from '@/content/project'

/**
 * Optional media slot. A clip at public/media/hero.mp4 (poster: hero-poster.jpg)
 * replaces the coded product view. Without the file, nothing changes.
 */
const HERO_VIDEO = '/media/hero.mp4'
const HERO_POSTER = '/media/hero-poster.jpg'
const videoReady = ref(false)
const headline = 'An agent that grows a skill tree instead of forgetting'.split(' ')
const run = ref(0)

// On phones the three panes sit side by side and are swiped between.
const views = ['Memory', 'Recording', 'Checks']
const page = ref(0)
const panes = ref<HTMLElement | null>(null)
function onSwipe() {
  const el = panes.value
  if (el) page.value = Math.round(el.scrollLeft / el.clientWidth)
}
function showPane(i: number) {
  panes.value?.scrollTo({ left: i * panes.value.clientWidth, behavior: 'smooth' })
}
function replay() {
  page.value = 0
  run.value++
}

const recorded = [
  { t: '00:04', what: 'Open the drafts folder', kind: 'icon' },
  { t: '00:11', what: 'Log in', kind: 'button' },
  { t: '00:19', what: 'Attach the report', kind: 'button' },
  { t: '00:27', what: 'Press Publish', kind: 'button' },
]
const checks = [
  { name: 'Repetition', note: 'Seen 4 times' },
  { name: 'Cohesion', note: 'Same order each time' },
  { name: 'Relevance', note: 'Ends in a result' },
  { name: 'Persistence', note: 'Across 3 days' },
]
</script>

<template>
  <section id="hero" class="hero">
    <video
      v-show="videoReady" class="scene" :src="HERO_VIDEO" :poster="HERO_POSTER" aria-hidden="true"
      autoplay muted loop playsinline preload="metadata"
      @loadeddata="videoReady = true" @error="videoReady = false"
    />
    <div class="lamps" aria-hidden="true"><i /><i /><i /></div>
    <div class="wrap">
      <div class="top">
        <RouterLink class="status glass enter" :to="{ path: '/', hash: '#film' }"><i />Bio-inspired memory for UI agents</RouterLink>
        <h1 aria-label="An agent that grows a skill tree instead of forgetting">
          <span v-for="(word, i) in headline" :key="i" class="word" aria-hidden="true"><span :class="{ grow: i > 2 && i < 7 }" :style="{ animationDelay: `${i * 70}ms` }">{{ word }}</span>{{ ' ' }}</span>
        </h1>
        <div class="side enter enter-2">
          <p>MEGAMIND is a memory-augmented architecture that learns UI tasks from screen recordings. Each new task becomes a new tree in memory, and steps that repeat are stored once.</p>
          <div class="ctas">
            <RouterLink class="btn btn--primary btn--lg" to="/architecture">Explore the architecture</RouterLink>
            <a class="btn btn--lg glass" :href="repo" target="_blank" rel="noopener noreferrer"><Github :size="16" />View on GitHub</a>
          </div>
        </div>
      </div>

      <figure class="window glass">
        <figcaption class="bar">
          <span class="name font-mono">publish-weekly-report</span>
          <span class="bar-end">
            <span class="meta">Design simulation of the planned system</span>
            <button class="replay" @click="replay"><RotateCcw :size="14" :stroke-width="1.5" /> Replay</button>
          </span>
        </figcaption>

        <div class="seg" role="group" aria-label="Simulation view">
          <button v-for="(v, i) in views" :key="v" :aria-pressed="page === i" @click="showPane(i)">{{ v }}</button>
        </div>

        <div :key="run" ref="panes" class="panes" @scroll.passive="onSwipe">
          <div class="pane">
            <h4>What you did</h4>
            <ol class="rec">
              <li v-for="(r, i) in recorded" :key="r.t" class="step-in" :style="{ animationDelay: `${600 + i * 260}ms` }">
                <span class="font-mono t">{{ r.t }}</span>
                <span class="w">{{ r.what }}</span>
                <span class="font-mono k">{{ r.kind }}</span>
              </li>
            </ol>
          </div>

          <div class="pane tree-pane">
            <h4>What it remembers</h4>
            <svg viewBox="0 0 440 270" role="img" aria-label="Skill tree: two compound tasks share the Log in skill, which is referenced twice">
              <g class="edges" fill="none">
                <path pathLength="1" style="--d: 900ms" d="M220 40V66H110V92" />
                <path pathLength="1" style="--d: 900ms" d="M220 40V66H330V92" />
                <path pathLength="1" style="--d: 1350ms" d="M110 124V158H56V196" />
                <path pathLength="1" style="--d: 1350ms" d="M110 124V158H176V196" />
                <path pathLength="1" style="--d: 1350ms" d="M330 124V158H384V196" />
                <path pathLength="1" style="--d: 2000ms" class="shared" d="M330 124V158H196V196" />
              </g>
              <g class="signals" aria-hidden="true">
                <circle r="4"><animateMotion dur="3.6s" begin="0s" repeatCount="indefinite" path="M220 40V66H110V158H176V196" /></circle>
                <circle r="4"><animateMotion dur="3.6s" begin="-1.8s" repeatCount="indefinite" path="M220 40V66H330V158H196V196" /></circle>
              </g>
              <g transform="translate(220 24)"><g class="node root" style="--d: 700ms"><rect x="-42" y="-16" width="84" height="32" rx="8" /><text y="4">Skills</text></g></g>
              <g transform="translate(110 108)"><g class="node big" style="--d: 1200ms"><rect x="-70" y="-16" width="140" height="32" rx="8" /><text y="4">Publish report</text></g></g>
              <g transform="translate(330 108)"><g class="node big" style="--d: 1300ms"><rect x="-70" y="-16" width="140" height="32" rx="8" /><text y="4">Upload invoice</text></g></g>
              <g transform="translate(56 212)"><g class="node" style="--d: 1650ms"><rect x="-48" y="-16" width="96" height="32" rx="8" /><text y="4">Attach file</text></g></g>
              <g transform="translate(186 212)"><g class="node shared-node" style="--d: 1750ms"><rect x="-48" y="-16" width="96" height="32" rx="8" /><text y="4">Log in</text></g></g>
              <g transform="translate(384 212)"><g class="node" style="--d: 1850ms"><rect x="-48" y="-16" width="96" height="32" rx="8" /><text y="4">Press Save</text></g></g>
              <g transform="translate(234 196)"><g class="count" style="--d: 2400ms"><rect x="-15" y="-10" width="30" height="20" rx="5" /><text y="4">×2</text></g></g>
            </svg>
            <p class="cap">One “Log in” skill, reused by two tasks</p>
          </div>

          <div class="pane">
            <h4>Why it would be kept</h4>
            <ul class="gate">
              <li v-for="(c, i) in checks" :key="c.name" class="step-in" :style="{ animationDelay: `${2500 + i * 280}ms` }">
                <Check :size="16" :stroke-width="1.5" />
                <span><b>{{ c.name }}</b><em>{{ c.note }}</em></span>
              </li>
            </ul>
            <p class="saved step-in" style="animation-delay: 3700ms">Saved to long-term memory</p>
          </div>
        </div>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.hero { position: relative; isolation: isolate; margin-top: calc(-1 * var(--hdr-h)); padding-block: calc(var(--hdr-h) + clamp(32px, 7vh, 80px)) clamp(64px, 9vh, 104px); }
.top { display: grid; justify-items: center; gap: 24px; text-align: center; margin-bottom: 56px; }
h1 { font-size: clamp(2.75rem, 6.4vw + 0.5rem, 6rem); line-height: 0.98; max-width: 15ch; letter-spacing: -0.028em; }
.word > span.grow { color: var(--color-accent); }
.status { display: inline-flex; align-items: center; gap: 10px; min-height: 40px; padding: 8px 18px; border-radius: 999px; text-decoration: none; color: var(--color-ink); font-size: var(--text-xs); font-weight: 500; text-align: left; }
.status i { width: 8px; height: 8px; flex: none; border-radius: 50%; background: var(--color-ember); }
.side { display: grid; gap: 24px; justify-items: center; }
.side p { font-size: var(--text-lead); color: var(--color-ink-2); max-width: 58ch; }
.ctas { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; }
.ctas .btn { border-radius: 999px; }
.meta { font-size: var(--text-xs); color: var(--color-muted); }

.window { margin: 0; border-radius: 28px; overflow: hidden; }
.bar { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 20px; border-bottom: 1px solid var(--color-rule); }
.name { font-size: var(--text-xs); color: var(--color-ink); }
.scene { position: absolute; inset: 0 0 auto; width: 100%; height: 640px; object-fit: cover; z-index: -1; opacity: 0.4; mask-image: linear-gradient(#000 40%, transparent); -webkit-mask-image: linear-gradient(#000 40%, transparent); }
.word { display: inline; }
.word > span { display: inline-block; animation: rise 900ms var(--ease-out) both; }
@keyframes rise { from { opacity: 0; transform: translateY(0.5em) rotate(3deg); filter: blur(6px); } }
.bar-end { display: flex; align-items: center; gap: 12px; }
.replay { display: inline-flex; align-items: center; gap: 4px; padding: 4px 8px; background: transparent; border: 1px solid var(--color-rule); border-radius: 6px; color: var(--color-muted); font: 500 var(--text-xs) var(--font-display); cursor: pointer; }
.replay:hover { color: var(--color-ink); border-color: var(--color-rule-2); }
.step-in { animation: step-in 500ms var(--ease-out) both; }
@keyframes step-in { from { opacity: 0; transform: translateX(-10px); } }
.edges path { stroke-dasharray: 1; animation: draw 700ms var(--ease-out) var(--d) both; }
@keyframes draw { from { stroke-dashoffset: 1; } }
.node, .count { transform-box: fill-box; transform-origin: center; animation: pop 600ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--d) both; }
@keyframes pop { from { opacity: 0; transform: scale(0.6); } }
.signals circle { fill: var(--color-ember); animation: fade-in 600ms 2.8s both; }
@keyframes fade-in { from { opacity: 0; } }
.window { animation: window-in 900ms var(--ease-out) 300ms both; }
@keyframes window-in { from { opacity: 0; transform: translateY(40px) scale(0.98); } }
@media (prefers-reduced-motion: reduce) { .signals { display: none; } }
.panes { display: grid; grid-template-columns: minmax(0, 3.2fr) minmax(0, 5fr) minmax(0, 2.8fr); }
.pane { padding: 20px; min-width: 0; }
.pane + .pane { border-left: 1px solid var(--color-rule); }
h4 { font-size: var(--text-xs); color: var(--color-muted); margin-bottom: 16px; }
ol, ul { list-style: none; margin: 0; padding: 0; }
.rec li { display: grid; grid-template-columns: 44px minmax(0, 1fr) auto; gap: 8px; align-items: baseline; padding-block: 12px; border-bottom: 1px solid var(--color-rule); font-size: var(--text-sm); }
.rec li:last-child { border-bottom: 0; }
.t, .k { font-size: 0.75rem; color: var(--color-muted); }

svg { display: block; width: 100%; max-width: 480px; height: auto; margin-inline: auto; }
.edges path { stroke: var(--color-rule-2); stroke-width: 1.5; }
.edges .shared { stroke: var(--color-accent); }
.node rect { fill: var(--color-paper); stroke: var(--color-rule-2); }
.node text, .count text { font: 500 13px var(--font-display); fill: var(--color-ink); text-anchor: middle; }
.node.root rect { fill: var(--color-ink); stroke: var(--color-ink); }
.node.root text { fill: var(--color-paper); }
.node.shared-node rect { fill: var(--color-accent); stroke: var(--color-accent); }
.node.shared-node text { fill: var(--color-accent-ink); }
.count rect { fill: var(--color-paper-3); stroke: var(--color-accent); }
.count text { font: 500 11px var(--font-mono); fill: var(--color-accent); }
.cap { text-align: center; font-size: var(--text-xs); color: var(--color-muted); margin-top: 8px; }

.gate li { display: grid; grid-template-columns: 16px 1fr; gap: 8px; padding-block: 8px; }
.gate svg { width: 16px; margin: 3px 0 0; color: var(--color-accent); }
.gate span { display: grid; }
.gate b { font-weight: 500; font-size: var(--text-sm); line-height: 1.4; }
.gate em { font-style: normal; font-size: var(--text-xs); color: var(--color-muted); }
.saved { margin-top: 16px; padding: 8px 12px; border-radius: var(--radius-sm); background: var(--color-accent-soft); color: var(--color-accent); font-size: var(--text-xs); font-weight: 500; }

@media (max-width: 960px) {
  .top { gap: 20px; margin-bottom: 40px; }
  .panes { grid-template-columns: minmax(0, 1fr); }
  .pane + .pane { border-left: 0; border-top: 1px solid var(--color-rule); }
  .node text { font-size: 15px; }
  .count text { font-size: 14px; }
  .tree-pane { order: -1; border-top: 0 !important; border-bottom: 1px solid var(--color-rule); }
}
.seg { display: none; }
@media (pointer: coarse) { .replay { min-height: 44px; padding-inline: 14px; } }
@media (max-width: 640px) {
  .hero { padding-top: calc(var(--hdr-h) + 24px); }
  .top { margin-bottom: 32px; }
  h1 { font-size: clamp(2.25rem, 11vw, 3.25rem); }
  .side { gap: 20px; justify-self: stretch; }
  .side p { font-size: var(--text-md); }
  .ctas { display: grid; justify-self: stretch; }
  .ctas .btn svg { width: 16px; flex: none; margin: 0; }
  .window { border-radius: 24px; }
  .bar { flex-wrap: wrap; row-gap: 0; padding: 8px 12px 8px 16px; }
  .bar-end { display: contents; }
  .replay { order: 1; margin-left: auto; }
  .meta { order: 2; flex-basis: 100%; }
  .seg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin: 10px 12px 0; padding: 4px; border-radius: 14px; background: var(--color-paper-2); }
  .seg button { min-height: 40px; border: 0; border-radius: 10px; background: transparent; color: var(--color-muted); font: 500 var(--text-xs) var(--font-display); cursor: pointer; }
  .seg button[aria-pressed='true'] { background: var(--color-paper-3); color: var(--color-ink); box-shadow: var(--shadow-sm); }
  .panes { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; overscroll-behavior-x: contain; scrollbar-width: none; }
  .pane { flex: 0 0 100%; scroll-snap-align: start; border: 0 !important; }
}
</style>
