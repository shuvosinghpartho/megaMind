<script setup lang="ts">
import { detector } from '@/content/project'
import IconScanner from './IconScanner.vue'

const small = [
  { v: detector.precision, k: 'precision' },
  { v: detector.recall, k: 'recall' },
  { v: detector.weights, k: 'model weights' },
]
</script>

<template>
  <section id="progress" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>What runs today</h2>
        <p class="sec-sub">Perception comes first. A small detector has been trained to recognise {{ detector.classes }} kinds of icon.</p>
      </div>

      <div v-reveal class="score card">
        <div>
          <p class="big">{{ detector.map50 }}</p>
          <p class="what">mAP@50 on {{ detector.testImages }} held-out images</p>
        </div>
        <dl>
          <div v-for="s in small" :key="s.k"><dt>{{ s.k }}</dt><dd>{{ s.v }}</dd></div>
        </dl>
        <p class="caveat">YOLOv10 nano, 100 epochs. The test images are synthetic, one clean icon on white. It has not been measured on real app screenshots yet.</p>
      </div>

      <IconScanner v-reveal="120" />
    </div>
  </section>
</template>

<style scoped>
.score { display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(0, 1fr); gap: clamp(20px, 4vw, 48px); align-items: center; padding: clamp(20px, 3vw, 32px); margin-bottom: 16px; }
.big { font: 400 clamp(3.5rem, 7vw, 6rem)/0.95 var(--font-serif); color: var(--color-accent); letter-spacing: -0.03em; }
.what { margin-top: 8px; font-weight: 500; font-size: var(--text-sm); }
dl { margin: 0; }
dl div { display: flex; justify-content: space-between; gap: 16px; padding-block: 10px; font-size: var(--text-sm); }
dl div + div { border-top: 1px solid var(--color-rule); }
dt { color: var(--color-muted); text-transform: capitalize; }
dd { margin: 0; font-family: var(--font-mono); }
.caveat { padding: 16px 18px; border-radius: 16px; background: var(--color-paper-2); font-size: var(--text-xs); color: var(--color-ink-2); }
@media (max-width: 900px) { .score { grid-template-columns: minmax(0, 1fr); } }
</style>
