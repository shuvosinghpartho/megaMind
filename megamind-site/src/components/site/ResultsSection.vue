<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowRight, Check, Ban, Cpu } from 'lucide-vue-next'
import { borrowed, pct, range, results, tokens } from '@/content/results'
import { rt, rp } from '@/content/results.bn'
import { t, num } from '@/i18n'
import CurveChart from './CurveChart.vue'
import Ring from './Ring.vue'
import CountUp from './CountUp.vue'

const current = ref(results[0]!.id)
const r = computed(() => results.find((x) => x.id === current.value)!)
const tone: Record<string, string> = { tagger: 'lilac', ranker: 'rose', detector: 'sky', type: 'peach', icon: 'sage' }
const lanes = computed(() => [
  {
    id: 'prompt', title: t('Reads the prompt', 'প্রম্পট পড়ে'),
    from: rt(results[0]!.input), to: rt(results[1]!.output), models: results.filter((x) => x.group === 'prompt'),
  },
  {
    id: 'screen', title: t('Reads the screen', 'স্ক্রিন পড়ে'),
    from: rt(results[2]!.input), to: t('The action', 'অ্যাকশন'), models: results.filter((x) => x.group === 'screen'),
  },
])

function choose(id: string) {
  current.value = id
}

const left = (lo: number) => `${(lo / tokens.axisMax) * 100}%`
const span = (lo: number, hi: number) => `${((hi - lo) / tokens.axisMax) * 100}%`
const lowest = Math.min(...tokens.others.map((o) => o.lo))
const highest = Math.max(...tokens.others.map((o) => o.hi))
const n = (v: number) => num(v.toLocaleString('en-US'))
</script>

<template>
  <section id="results" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('Results', 'ফলাফল') }}</p>
        <h2 v-html="t('Five models. <em>All measured.</em>', 'পাঁচটি মডেল। <em>সবকটি মাপা।</em>')" />
      </div>

      <!-- The pipeline: a request moves left to right through the models, and a light runs along it. -->
      <div v-reveal class="board canvas" role="group" :aria-label="t('The five models', 'পাঁচটি মডেল')">
        <div v-for="(lane, li) in lanes" :key="lane.id" class="lane" :class="lane.id">
          <span class="tag">{{ lane.title }}</span>
          <div class="track-row">
            <span class="chip start">{{ lane.from }}</span>
            <template v-for="(m, i) in lane.models" :key="m.id">
              <i class="wire" :style="{ '--d': `${(li * 3 + i) * 0.55}s` }" aria-hidden="true" />
              <button class="node" :class="[`t-${tone[m.id]}`, { on: current === m.id }]" :aria-pressed="current === m.id" @click="choose(m.id)">
                <span class="no">{{ num(m.step) }}</span>
                <span class="gauge"><Ring :value="m.headline" :size="76" /><b><CountUp :to="m.headline" :decimals="1" suffix="%" /></b></span>
                <span class="nm">{{ m.name }}</span>
                <span class="what">{{ rt(m.tab) }}</span>
              </button>
            </template>
            <i class="wire" :style="{ '--d': `${(li * 3 + lane.models.length) * 0.55}s` }" aria-hidden="true" />
            <span class="chip end">{{ lane.to }}</span>
          </div>
        </div>
      </div>

      <ul v-reveal class="borrowed" :aria-label="t('Ready-made', 'তৈরি মডেল')">
        <li class="label"><Cpu :size="15" aria-hidden="true" />{{ t('Also used, ready-made', 'সঙ্গে ব্যবহৃত, তৈরি মডেল') }}</li>
        <li v-for="b in borrowed" :key="b.name"><b>{{ rt(b.name) }}</b><span>{{ rt(b.does) }}</span></li>
      </ul>

      <!-- Detail for the chosen model -->
      <article :key="r.id" class="panel card" :class="`t-${tone[r.id]}`" aria-live="polite">
        <header class="head">
          <div>
            <p class="who"><span class="tag">{{ num(r.step) }} / {{ num(results.length) }}</span><b>{{ r.name }}</b><em>{{ rt(r.build) }} · {{ r.params }}</em></p>
            <h3>{{ rt(r.question) }}</h3>
            <p class="role">{{ rt(r.role) }}</p>
            <p class="io"><i>{{ rt(r.input) }}</i><ArrowRight :size="14" aria-hidden="true" /><i>{{ rt(r.output) }}</i></p>
          </div>
          <div class="hero">
            <span class="gauge big-ring"><Ring :key="r.id" :value="r.headline" :size="150" :stroke="8" /><b>{{ rp(pct(r.headline)) }}</b></span>
            <p class="what">{{ rt(r.metric) }}<small>{{ rt(r.on) }}</small></p>
          </div>
        </header>

        <div class="cols">
          <div class="rows" role="list" :aria-label="t('Score on each data split', 'প্রতিটি ডেটা ভাগে স্কোর')">
            <p class="cap">{{ t('Same model, every split', 'একই মডেল, প্রতিটি ভাগ') }}</p>
            <div v-for="row in r.rows" :key="row.label" class="row" :class="{ key: row.key }" role="listitem">
              <span class="lbl">{{ rt(row.label) }}<small v-if="row.note">{{ rt(row.note) }}</small></span>
              <b :class="{ empty: row.v == null }">{{ rp(pct(row.v)) }}</b>
              <i class="bar"><u :style="{ width: `${row.v ?? 0}%` }" /></i>
            </div>
          </div>

          <div class="charts">
            <CurveChart v-if="r.curve" :key="r.id" :ys="r.curve.ys" :xs="[rt(r.curve.xs[0]), rt(r.curve.xs[1])]" :title="rt(r.curve.title)" :note="rt(r.curve.note)" />
            <section v-for="c in r.compares" :key="c.title" class="compare">
              <h5>{{ rt(c.title) }}</h5>
              <ul>
                <li v-for="b in c.rows" :key="b.label" :class="{ us: b.us }">
                  <span class="lbl">{{ rt(b.label) }}<small v-if="b.note">{{ rt(b.note) }}</small></span>
                  <b>{{ rp(pct(b.v)) }}</b>
                  <i class="bar"><u :style="{ width: `${b.v}%` }" /></i>
                </li>
              </ul>
            </section>
          </div>
        </div>

        <dl class="stats">
          <div v-for="s in r.stats.slice(0, 6)" :key="s.k"><dt>{{ rt(s.k) }}</dt><dd>{{ rt(s.v) }}</dd></div>
        </dl>

        <details class="more">
          <summary>{{ t('How to read this, and what to keep in mind', 'কীভাবে পড়বেন, আর কী মনে রাখবেন') }}</summary>
          <div class="foot">
            <div>
              <p class="read">{{ rt(r.reading) }}</p>
              <ul class="notes">
                <li v-for="x in r.notes" :key="x">{{ rt(x) }}</li>
              </ul>
            </div>
            <ul class="data" :aria-label="t('Data and training', 'ডেটা ও ট্রেনিং')">
              <li v-for="d in r.data" :key="d.k"><span>{{ rt(d.k) }}</span><b>{{ rt(d.v) }}</b></li>
            </ul>
          </div>
        </details>
      </article>

      <!-- Tokens -->
      <div v-reveal class="tokens card beam-card">
        <div class="tok-top">
          <div class="tok-title">
            <span class="tag">{{ t('Cost of one task', 'একটি কাজের খরচ') }}</span>
            <p class="task">{{ rt(tokens.task) }}</p>
          </div>
          <div class="versus">
            <p class="zero"><b><CountUp :to="0" /></b><span>MegaMind · {{ t('LLM tokens', 'LLM টোকেন') }}</span></p>
            <p class="others"><b>{{ num(range(lowest, highest)) }}</b><span>{{ t('five cloud models', 'পাঁচটি ক্লাউড মডেল') }}</span></p>
          </div>
        </div>

        <div class="chart" role="table" :aria-label="t('Estimated input tokens', 'আনুমানিক ইনপুট টোকেন')">
          <div class="scale" aria-hidden="true"><span v-for="k in tokens.ticks" :key="k" :style="{ left: left(k) }">{{ n(k) }}</span></div>
          <div v-for="o in tokens.others" :key="o.model" class="trow" role="row">
            <span class="m" role="cell">{{ o.model }}</span>
            <span class="track" role="cell" aria-hidden="true">
              <i v-for="k in tokens.ticks" :key="k" class="tick" :style="{ left: left(k) }" />
              <u :style="{ left: left(o.lo), width: span(o.lo, o.hi) }" />
            </span>
            <b role="cell">{{ num(range(o.lo, o.hi)) }}</b>
          </div>
          <div class="trow us" role="row">
            <span class="m" role="cell">{{ tokens.us.model }}<small>{{ rt(tokens.us.how) }}</small></span>
            <span class="track" role="cell" aria-hidden="true">
              <i v-for="k in tokens.ticks" :key="k" class="tick" :style="{ left: left(k) }" />
              <em class="pin"><Check :size="12" :stroke-width="3" /></em>
            </span>
            <b role="cell"><Ban :size="14" aria-hidden="true" />{{ t('0 LLM tokens', '০ LLM টোকেন') }}</b>
          </div>
        </div>

        <p class="small">{{ t('Estimates, not measurements. Gemini only ever gets text, never the screenshot.', 'আনুমানিক, মাপা নয়। Gemini শুধু টেক্সট পায়, স্ক্রিনশট কখনো নয়।') }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.t-lilac { --c: var(--stroke-lilac); --bg: var(--tint-lilac); --ink: var(--tint-lilac-ink); }
.t-rose { --c: var(--stroke-rose); --bg: var(--tint-rose); --ink: var(--tint-rose-ink); }
.t-sky { --c: var(--stroke-sky); --bg: var(--tint-sky); --ink: var(--tint-sky-ink); }
.t-peach { --c: var(--stroke-peach); --bg: var(--tint-peach); --ink: var(--tint-peach-ink); }
.t-sage { --c: var(--color-accent); --bg: var(--tint-sage); --ink: var(--tint-sage-ink); }

/* ── The pipeline board ── */
.board { display: grid; gap: 28px; padding: clamp(18px, 3vw, 34px); }
.lane { display: grid; gap: 14px; }
.lane .tag { width: fit-content; }
.track-row { display: flex; align-items: stretch; gap: 0; }
.chip { align-self: center; flex: none; max-width: 112px; padding: 10px 12px; border-radius: 14px; border: 1px dashed var(--color-rule-2); background: color-mix(in oklab, var(--color-paper-3) 80%, transparent); font: 500 var(--text-xs)/1.3 var(--font-mono); text-align: center; color: var(--color-ink-2); }
[lang='bn'] .chip { font-family: var(--font-display); }
.wire { position: relative; align-self: center; flex: 0 0 clamp(22px, 3.4vw, 52px); height: 2px; border-radius: 2px; background: repeating-linear-gradient(90deg, color-mix(in oklab, var(--color-accent) 50%, transparent) 0 5px, transparent 5px 10px); }
/* A light runs along every wire, one after another, and never stops. */
.wire::after { content: ''; position: absolute; top: -3px; left: 0; width: 8px; height: 8px; border-radius: 50%; background: var(--color-accent); box-shadow: 0 0 10px var(--color-accent); opacity: 0; animation: travel 3.4s linear infinite; animation-delay: var(--d); }
@keyframes travel { 0% { left: 0; opacity: 0; } 8% { opacity: 1; } 28%, 100% { left: calc(100% - 8px); opacity: 0; } 22% { opacity: 1; } }
.node { position: relative; flex: 1 1 0; min-width: 0; display: grid; justify-items: center; gap: 8px; padding: 16px 10px 14px; border-radius: 24px; border: 1px solid color-mix(in oklab, var(--c) 30%, transparent); background: var(--bg); color: var(--ink); font: inherit; text-align: center; cursor: pointer; box-shadow: var(--hair); transition: transform var(--dur-normal) cubic-bezier(.3, 1.4, .5, 1), box-shadow var(--dur-normal) var(--ease-out), border-color var(--dur-fast); }
.node:hover { transform: translateY(-4px); box-shadow: var(--lift); }
.node.on { border-color: var(--c); box-shadow: 0 0 0 2px color-mix(in oklab, var(--c) 28%, transparent), var(--pop); transform: translateY(-6px) scale(1.03); }
.node .no { position: absolute; left: 12px; top: 10px; display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--c); color: var(--color-paper-3); font: 600 0.6875rem/1 var(--font-mono); }
.gauge { position: relative; display: grid; place-items: center; color: var(--ink); --c: inherit; }
.gauge :deep(.fill) { stroke: var(--c); }
.gauge b { position: absolute; font: 400 1.0625rem/1 var(--font-serif); font-variant-numeric: tabular-nums; }
.node .nm { font: 400 var(--text-md)/1.15 var(--font-serif); color: var(--color-ink); }
.node .what { font-size: 0.75rem; line-height: 1.3; opacity: 0.85; }

.borrowed { list-style: none; margin: 14px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; }
.borrowed li { display: grid; gap: 4px; align-content: start; padding: 12px 14px; border-radius: 16px; border: 1px dashed var(--color-rule-2); font-size: 0.75rem; line-height: 1.5; color: var(--color-muted); }
.borrowed b { font: 600 var(--text-xs)/1.3 var(--font-display); color: var(--color-ink); }
.borrowed .label { grid-column: 1 / -1; display: flex; align-items: center; gap: 8px; padding: 0 2px; border: 0; font: 500 0.6875rem/1 var(--font-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-muted); }

/* ── The chosen model ── */
.panel { margin-top: 28px; padding: 8px; border-radius: 30px; scroll-margin-top: calc(var(--hdr-h) + 24px); animation: rise 420ms var(--ease-out) both; }
.head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px 32px; padding: clamp(18px, 3vw, 32px); border-radius: 24px; background: var(--bg); color: var(--ink); }
.who { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; margin-bottom: 14px; max-width: none; }
.who .tag { border-color: color-mix(in oklab, var(--c) 55%, transparent); background: transparent; color: var(--ink); }
.who b { font: 600 var(--text-md)/1 var(--font-mono); }
.who em { font: 500 0.75rem/1 var(--font-mono); font-style: normal; opacity: 0.75; }
h3 { max-width: 22ch; font: 400 clamp(1.5rem, 2.6vw, 2.125rem)/1.15 var(--font-serif); letter-spacing: -0.01em; color: var(--color-ink); }
.role { max-width: 46ch; margin-top: 10px; font-size: var(--text-sm); color: var(--ink); opacity: 0.9; }
.io { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; max-width: none; font: 500 0.75rem/1.2 var(--font-mono); }
[lang='bn'] .io { font-family: var(--font-display); }
.io i { padding: 5px 10px; border-radius: 999px; border: 1px dashed color-mix(in oklab, var(--c) 55%, transparent); font-style: normal; }
.hero { display: flex; align-items: center; gap: 18px; }
.big-ring { color: var(--ink); }
.big-ring b { font: 400 2rem/1 var(--font-serif); letter-spacing: -0.02em; }
.hero .what { display: grid; gap: 2px; max-width: 18ch; font-weight: 600; font-size: var(--text-sm); }
.hero .what small { font-weight: 400; font-size: var(--text-xs); opacity: 0.8; }

.cols { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(20px, 4vw, 48px); padding: clamp(18px, 3vw, 32px); }
.cap { max-width: none; margin-bottom: 4px; font: 500 0.6875rem/1.2 var(--font-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-muted); }
[lang='bn'] .cap { font-family: var(--font-display); letter-spacing: 0; text-transform: none; }
.row, .compare li { display: grid; grid-template-columns: minmax(0, 1fr) auto; column-gap: 16px; row-gap: 6px; padding-block: 10px; }
.row + .row, .compare li + li { border-top: 1px dashed var(--color-rule-2); }
.lbl { display: flex; flex-wrap: wrap; align-items: baseline; gap: 2px 8px; font-size: var(--text-sm); color: var(--color-ink-2); }
.lbl small { font-size: 0.6875rem; color: var(--color-muted); }
.row b, .compare b { font: 500 var(--text-sm)/1.3 var(--font-mono); font-variant-numeric: tabular-nums; }
b.empty { color: var(--color-muted); font-weight: 400; }
.bar { grid-column: 1 / -1; display: block; height: 7px; border-radius: 99px; background: var(--color-paper-2); overflow: hidden; }
.bar u { display: block; height: 100%; border-radius: inherit; background: color-mix(in oklab, var(--c) 40%, var(--color-rule-2)); transform-origin: left; animation: grow 900ms var(--ease-out) both; }
.row.key .bar u, .compare .us .bar u { background: var(--c); }
.row.key b, .compare .us b { color: var(--c); }
.row.key .lbl, .compare .us .lbl { color: var(--color-ink); font-weight: 500; }

.charts { display: flex; flex-direction: column; gap: 28px; align-self: start; }
.compare h5 { margin: 0 0 6px; font: 600 var(--text-sm)/1.3 var(--font-display); color: var(--color-ink); }
.compare ul { list-style: none; margin: 0; padding: 0; }

.stats { margin: 0; padding: 0 clamp(18px, 3vw, 32px) clamp(18px, 3vw, 28px); display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; }
.stats div { display: grid; gap: 4px; align-content: start; padding: 12px 14px; border-radius: 16px; background: var(--color-paper-2); }
dt { font-size: 0.75rem; color: var(--color-muted); }
dd { margin: 0; font: 500 var(--text-md)/1.25 var(--font-mono); font-variant-numeric: tabular-nums; }

.more { margin: 0 clamp(10px, 2vw, 20px) 10px; border-radius: 18px; border: 1px dashed var(--color-rule-2); }
.more summary { cursor: pointer; list-style: none; padding: 14px 18px; font: 500 var(--text-sm)/1.3 var(--font-display); color: var(--color-accent); }
.more summary::-webkit-details-marker { display: none; }
.more summary::before { content: '+'; display: inline-block; width: 1.2em; font-family: var(--font-mono); }
.more[open] summary::before { content: '–'; }
.foot { display: grid; grid-template-columns: minmax(0, 6fr) minmax(0, 5fr); gap: clamp(20px, 4vw, 40px); padding: 0 18px 18px; }
.read { max-width: none; font-size: var(--text-sm); line-height: 1.6; color: var(--color-ink-2); }
.notes { list-style: none; margin: 14px 0 0; padding: 0; display: grid; gap: 8px; }
.notes li { position: relative; padding-left: 18px; font-size: var(--text-xs); line-height: 1.55; color: var(--color-muted); }
.notes li::before { content: ''; position: absolute; left: 2px; top: 0.55em; width: 7px; height: 7px; border-radius: 50%; border: 2px solid var(--stroke-peach); }
.data { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; align-content: start; }
.data li { display: grid; gap: 2px; padding: 10px 12px; border-radius: 12px; border: 1px solid var(--color-rule); font-size: 0.6875rem; color: var(--color-muted); }
.data b { font: 500 var(--text-xs)/1.35 var(--font-mono); color: var(--color-ink); }

/* ── Tokens ── */
.tokens { margin-top: 28px; }
.tokens .tag { margin-bottom: 12px; }
.tokens { padding: clamp(20px, 3.5vw, 40px); border-radius: 30px; }
.tok-top { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 24px 40px; margin-bottom: 32px; }
.task { max-width: none; font: 400 clamp(1.25rem, 2.4vw, 1.625rem)/1.25 var(--font-serif); color: var(--color-ink); }
.ask { margin-top: 8px; max-width: 44ch; font-size: var(--text-sm); }
.versus { display: flex; gap: clamp(20px, 4vw, 48px); }
.versus p { display: grid; gap: 4px; max-width: none; }
.versus b { font: 400 clamp(2.5rem, 5vw, 4rem)/1 var(--font-serif); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.versus span { font-size: 0.75rem; color: var(--color-muted); }
.zero b { color: var(--color-accent); font-size: clamp(3.5rem, 7vw, 5.5rem); }
.others b { color: var(--color-muted); font-size: clamp(1.75rem, 3.4vw, 2.5rem); line-height: 1.5; }

.chart { position: relative; display: grid; gap: 6px; }
.scale { position: relative; height: 18px; margin-left: 190px; margin-right: 150px; font: 400 0.6875rem/1 var(--font-mono); color: var(--color-muted); }
.scale span { position: absolute; transform: translateX(-50%); }
.scale span:first-child { transform: none; }
.scale span:last-child { transform: translateX(-100%); }
.trow { display: grid; grid-template-columns: 190px minmax(0, 1fr) 150px; align-items: center; gap: 0; min-height: 44px; }
.trow + .trow { border-top: 1px solid var(--color-rule); }
.m { display: grid; gap: 2px; padding-right: 12px; font-size: var(--text-sm); font-weight: 500; color: var(--color-ink); }
.m small { font-size: 0.6875rem; font-weight: 400; color: var(--color-muted); }
.track { position: relative; display: block; height: 16px; }
.track::before { content: ''; position: absolute; inset-block: 5px; inset-inline: 0; border-radius: 99px; background: var(--color-paper-2); }
.tick { position: absolute; top: 0; bottom: 0; width: 1px; background: var(--color-rule); }
.track u { position: absolute; top: 3px; bottom: 3px; border-radius: 99px; background: color-mix(in oklab, var(--color-ink-2) 62%, var(--color-paper)); transform-origin: left; animation: grow 1000ms var(--ease-out) both; }
.trow b { padding-left: 12px; font: 500 var(--text-xs)/1.2 var(--font-mono); text-align: right; font-variant-numeric: tabular-nums; color: var(--color-ink-2); }
.trow.us { margin-top: 8px; padding: 6px 12px; margin-inline: -12px; border: 1px solid color-mix(in oklab, var(--color-accent) 45%, transparent); border-radius: 16px; background: var(--color-accent-soft); }
.trow.us + .trow { border-top: 0; }
.trow.us .m { color: var(--color-accent); font-weight: 600; }
.pin { position: absolute; left: 0; top: 0; display: grid; place-items: center; width: 16px; height: 16px; border-radius: 50%; background: var(--color-accent); color: var(--color-paper); }
.trow.us b { display: inline-flex; align-items: center; justify-content: flex-end; gap: 6px; color: var(--color-accent); font-weight: 600; }
.tokens > .small { margin-top: 24px; }

@keyframes grow { from { transform: scaleX(0); } }
@keyframes rise { from { opacity: 0; transform: translateY(10px); } }
@media (prefers-reduced-motion: reduce) { .panel, .bar u, .track u { animation: none; } .wire::after { animation: none; } }

@media (max-width: 1080px) { .borrowed { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media (max-width: 900px) {
  .cols, .foot { grid-template-columns: minmax(0, 1fr); }
  h3 { max-width: none; }
}
/* On a phone each lane becomes a column: the light runs downward. */
@media (max-width: 760px) {
  .track-row { flex-direction: column; align-items: stretch; }
  .chip { align-self: center; max-width: none; }
  .wire { align-self: center; flex: 0 0 26px; width: 2px; height: auto; background: repeating-linear-gradient(180deg, color-mix(in oklab, var(--color-accent) 50%, transparent) 0 5px, transparent 5px 10px); }
  .wire::after { top: 0; left: -3px; animation-name: travel-y; }
  @keyframes travel-y { 0% { top: 0; opacity: 0; } 8% { opacity: 1; } 28%, 100% { top: calc(100% - 8px); opacity: 0; } 22% { opacity: 1; } }
  .node { grid-template-columns: auto 1fr; grid-template-rows: auto auto; justify-items: start; text-align: left; column-gap: 14px; padding: 14px 16px 14px 14px; }
  .node .no { left: auto; right: 14px; top: 12px; }
  .node .gauge { grid-row: 1 / 3; }
  .node:hover, .node.on { transform: none; }
  .hero { gap: 14px; }
  .big-ring :deep(svg) { width: 112px; height: 112px; }
  .big-ring b { font-size: 1.875rem; }
}
@media (max-width: 720px) {
  .trow { grid-template-columns: minmax(0, 1fr) auto; row-gap: 6px; padding-block: 10px; }
  .trow .track { grid-column: 1 / -1; order: 3; }
  .trow b { padding-left: 0; }
  .scale { display: none; }
  .trow.us { margin-inline: 0; }
  .tok-top { margin-bottom: 20px; }
}
@media (max-width: 640px) {
  .borrowed { grid-template-columns: minmax(0, 1fr); }
  .data { grid-template-columns: minmax(0, 1fr); }
  .versus { gap: 24px; }
  .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
</style>
