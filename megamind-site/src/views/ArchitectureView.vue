<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'
import { Github } from 'lucide-vue-next'
import SystemMap from '@/components/arch/SystemMap.vue'
import MemoryLab from '@/components/arch/MemoryLab.vue'
import GateLab from '@/components/arch/GateLab.vue'
import DecayLab from '@/components/arch/DecayLab.vue'
import SiteFooter from '@/components/site/SiteFooter.vue'
import { dataModel, evaluation, questions, repo, stack } from '@/content/project'

const title = document.title
onMounted(() => (document.title = 'Architecture | MEGAMIND'))
onUnmounted(() => (document.title = title))
</script>

<template>
  <div class="arch">
    <header class="intro">
      <div class="lamps" aria-hidden="true"><i /><i /><i /></div>
      <div class="wrap">
        <h1>Inside the architecture</h1>
        <p>Perception turns a recording into actions. Memory decides which of them are worth keeping, where to put them and when to let them go. Every part below is built and working. The scores are on the home page, under Results.</p>
        <nav aria-label="On this page" class="toc">
          <RouterLink v-for="[id, label] in [['map', 'System map'], ['trees', 'Skill trees'], ['gate', 'Growth gate'], ['decay', 'Forgetting'], ['build', 'Stack and evaluation'], ['open', 'Open questions']]" :key="id" class="glass" :to="{ hash: `#${id}` }">{{ label }}</RouterLink>
        </nav>
      </div>
    </header>

    <section id="map" class="section">
      <div class="wrap">
        <div v-reveal class="sec-head"><p class="eyebrow">How it fits together</p><h2>The system <em>at a glance</em></h2></div>
        <SystemMap v-reveal="100" />
      </div>
    </section>

    <section id="trees" class="section section--alt">
      <div class="wrap">
        <div v-reveal class="sec-head">
          <h2>Big Trees and Small Trees</h2>
          <p class="sec-sub">A Big Tree is a compound task in one context, such as a post on the web or in an app. It points to Small Trees, the atomic skills. A skill’s reference count is the number of tasks that use it, and at zero it is deleted.</p>
        </div>
        <MemoryLab v-reveal />
        <figure v-reveal class="code card">
          <figcaption>Data model sketch.</figcaption>
          <pre tabindex="0"><code>{{ dataModel }}</code></pre>
        </figure>
      </div>
    </section>

    <section id="gate" class="section">
      <div class="wrap">
        <div v-reveal class="sec-head">
          <h2>The growth-check gate</h2>
          <p class="sec-sub">Nothing reaches long-term memory until it passes all four checks. A cluster that fails waits in short-term memory, or is discarded when its time runs out. Move the thresholds and see what gets through.</p>
        </div>
        <GateLab v-reveal="100" />
      </div>
    </section>

    <section id="decay" class="section section--alt">
      <div class="wrap">
        <div v-reveal class="sec-head">
          <h2>Forgetting on purpose</h2>
          <p class="sec-sub">Two rules keep memory small. Reference counting removes skills nothing points to. Time decay weakens graph edges that are not used, and cuts them below a threshold.</p>
        </div>
        <DecayLab v-reveal="100" />
      </div>
    </section>

    <section id="build" class="section">
      <div class="wrap">
        <div v-reveal class="sec-head"><h2>What it is built with, and how it is judged</h2></div>
        <div class="two">
          <ul v-reveal class="card rows">
            <li v-for="s in stack" :key="s.part"><span>{{ s.part }}</span><b>{{ s.tool }}</b><em>{{ s.why }}</em></li>
          </ul>
          <ul v-reveal="120" class="card rows">
            <li v-for="e in evaluation" :key="e.area"><span>{{ e.area }}</span><b>{{ e.metric }}</b><em>Phase {{ e.phase }}</em></li>
          </ul>
        </div>
      </div>
    </section>

    <section id="open" class="section section--alt">
      <div class="wrap">
        <div v-reveal class="sec-head"><h2>Still unanswered</h2></div>
        <div class="qs">
          <article v-for="(q, i) in questions" :key="q.q" v-reveal="(i % 2) * 100" class="card">
            <h3>{{ q.q }}</h3>
            <p>{{ q.a }}</p>
          </article>
        </div>
        <div class="end">
          <a class="btn btn--primary btn--lg" :href="repo" target="_blank" rel="noopener noreferrer"><Github :size="16" />Read the source</a>
          <RouterLink class="btn btn--lg" to="/">Back to the overview</RouterLink>
        </div>
      </div>
    </section>

    <SiteFooter />
  </div>
</template>

<style scoped>
.intro { position: relative; isolation: isolate; margin-top: calc(-1 * var(--hdr-h)); padding-block: calc(var(--hdr-h) + clamp(40px, 9vh, 96px)) 32px; text-align: center; }
.intro h1 { margin-bottom: 20px; }
.intro p { margin-inline: auto; max-width: 62ch; font-size: var(--text-lead); color: var(--color-ink-2); }
.toc { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 32px; }
.toc a { min-height: 44px; display: inline-flex; align-items: center; padding: 0 18px; border-radius: 999px; color: var(--color-ink); font-size: var(--text-sm); font-weight: 500; text-decoration: none; }
.code { margin: 16px 0 0; padding: 24px; min-width: 0; }
figcaption { font-size: var(--text-xs); color: var(--color-muted); margin-bottom: 12px; }
pre { margin: 0; position: relative; z-index: 1; overflow-x: auto; padding: 20px; border-radius: 12px; background: var(--stage-bg); color: var(--stage-ink); font-size: 0.8125rem; line-height: 1.7; }
.two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.rows { list-style: none; margin: 0; padding: 8px 24px; }
.rows li { display: grid; grid-template-columns: 110px minmax(0, 1fr); column-gap: 16px; padding-block: 16px; }
.rows li + li { border-top: 1px solid var(--color-rule); }
.rows span { grid-row: span 2; color: var(--color-muted); font-size: var(--text-sm); }
.rows b { font-weight: 500; font-size: var(--text-sm); }
.rows em { font-style: normal; font-size: var(--text-xs); color: var(--color-muted); }
.qs { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.qs article { padding: 24px; }
.qs p { margin-top: 8px; font-size: var(--text-sm); color: var(--color-muted); }
.end { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 48px; }
.end .btn { border-radius: 999px; }
@media (max-width: 800px) { .two, .qs { grid-template-columns: minmax(0, 1fr); } .rows { padding: 4px 16px; } .rows li { grid-template-columns: minmax(0, 1fr); gap: 4px; } .rows span { grid-row: auto; } }
@media (max-width: 640px) {
  .intro { padding-top: calc(var(--hdr-h) + 32px); padding-bottom: 8px; }
  .toc { flex-wrap: nowrap; justify-content: flex-start; overflow-x: auto; scrollbar-width: none; margin: 24px calc(-1 * var(--pad)) 0; padding: 4px var(--pad) 16px; }
  .toc a { flex: none; }
  .code { padding: 16px; }
  .qs article { padding: 20px; }
  .end { display: grid; }
}
</style>
