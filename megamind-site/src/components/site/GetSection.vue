<script setup lang="ts">
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { Download, Github, Copy, Check, Terminal } from 'lucide-vue-next'
import { repo } from '@/content/project'

const zip = `${repo}/archive/refs/heads/main.zip`
const systems = [
  { id: 'unix', label: 'macOS and Linux', python: 'python3', activate: 'source .venv/bin/activate' },
  { id: 'win', label: 'Windows', python: 'python', activate: '.venv\\Scripts\\activate' },
]
const os = ref(typeof navigator !== 'undefined' && /Win/.test(navigator.userAgent) ? 'win' : 'unix')
const lines = computed(() => {
  const s = systems.find((x) => x.id === os.value)!
  return [
    `git clone ${repo}.git`,
    'cd megaMind',
    `${s.python} -m venv .venv`,
    s.activate,
    'pip install ultralytics',
    'yolo detect train data=your-data.yaml model=yolov8n.pt',
  ]
})

const copied = ref(false)
async function copy() {
  await navigator.clipboard.writeText(lines.value.join('\n'))
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}

const tiers = [
  { name: 'Design and source', state: 'Available now', ready: true, text: 'The architecture write-up, diagrams and this website, all in the public repository.' },
  { name: 'Perception module', state: 'Available now', ready: true, text: 'Train and run the detector with Ultralytics on your own labelled screenshots.' },
  { name: 'The MEGAMIND agent', state: 'Not released yet', ready: false, text: 'Skill memory and replay are still being built. Watch the repository to hear about it.' },
]
</script>

<template>
  <section id="get" class="section">
    <div class="wrap">
      <div v-reveal class="stage">
        <i class="lamp a" aria-hidden="true" /><i class="lamp b" aria-hidden="true" />

        <div class="hero">
          <div class="pitch">
            <h2>Get MEGAMIND</h2>
            <p>Take the project home today. It is early, so you get the source and the perception module, free to read and try.</p>
            <div class="ctas">
              <a class="btn btn--lg solid" :href="zip"><Download :size="18" />Download ZIP</a>
              <a class="btn btn--lg ghost" :href="repo" target="_blank" rel="noopener noreferrer"><Github :size="18" />Open on GitHub</a>
            </div>
            <RouterLink class="learn" to="/architecture">Read how it works first</RouterLink>
          </div>

          <div class="term glass">
            <div class="term-head">
              <Terminal :size="16" />
              <div class="tabs" role="group" aria-label="Operating system">
                <button v-for="s in systems" :key="s.id" :aria-pressed="os === s.id" @click="os = s.id">{{ s.label }}</button>
              </div>
              <button class="copy" :aria-label="copied ? 'Copied' : 'Copy commands'" @click="copy"><Check v-if="copied" :size="15" /><Copy v-else :size="15" /></button>
            </div>
            <ol tabindex="0">
              <li v-for="l in lines" :key="l"><code>{{ l }}</code></li>
            </ol>
          </div>
        </div>

        <ul class="tiers swipe">
          <li v-for="t in tiers" :key="t.name" class="glass" :class="{ soon: !t.ready }">
            <span class="state"><i />{{ t.state }}</span>
            <h3>{{ t.name }}</h3>
            <p>{{ t.text }}</p>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.stage { position: relative; isolation: isolate; overflow: hidden; padding: clamp(24px, 5vw, 64px); border-radius: 36px; background: radial-gradient(120% 90% at 50% 0%, var(--stage-glow), var(--stage-bg) 68%); color: var(--stage-ink); border: 1px solid var(--stage-line); box-shadow: var(--shadow-lg); }
.lamp { position: absolute; z-index: -1; width: 70%; aspect-ratio: 1; border-radius: 50%; animation: drift 14s ease-in-out infinite alternate; }
.lamp.a { left: -18%; top: -30%; background: radial-gradient(closest-side, var(--stage-lamp-a), transparent); }
.lamp.b { right: -20%; bottom: -36%; background: radial-gradient(closest-side, var(--stage-lamp-b), transparent); animation-delay: -7s; }
@keyframes drift { to { transform: translate3d(8%, 6%, 0) scale(1.15); } }
.glass { --glass-tint: rgb(255 255 255 / 0.06); --glass-edge: var(--stage-line); border-color: var(--stage-line); }

.hero { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 3vw, 40px); align-items: center; }
h2 { color: inherit; font-size: clamp(2.5rem, 5vw, 4.25rem); line-height: 1.05; overflow-wrap: normal; }
.pitch > p { margin-top: 20px; max-width: 40ch; font-size: var(--text-lead); color: var(--stage-dim); }
.ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 32px; }
.ctas .btn { height: 54px; padding: 0 26px; border-radius: 999px; }
.solid { background: var(--stage-ink); border-color: var(--stage-ink); color: var(--stage-bg); }
.solid:hover { background: #fff; }
.ghost { background: transparent; border-color: var(--stage-line); color: var(--stage-ink); }
.ghost:hover { background: rgb(255 255 255 / 0.08); }
.learn { display: inline-block; margin-top: 16px; padding-block: 10px; color: var(--stage-hi); font-size: var(--text-sm); font-weight: 500; text-underline-offset: 4px; }

.term { min-width: 0; border-radius: 24px; padding: 10px; }
.term-head { display: flex; align-items: center; gap: 10px; padding: 4px 6px 12px; }
.term-head > svg { flex: none; color: var(--stage-hi); }
.tabs { display: flex; gap: 4px; margin-right: auto; flex-wrap: wrap; }
.tabs button, .copy { min-height: 44px; border: 0; border-radius: 999px; cursor: pointer; font: 500 var(--text-xs) var(--font-display); color: var(--stage-dim); background: transparent; }
.tabs button { padding: 0 14px; }
.tabs button[aria-pressed='true'] { background: rgb(255 255 255 / 0.14); color: #fff; }
.copy { width: 44px; flex: none; display: grid; place-items: center; background: rgb(255 255 255 / 0.1); }
ol { margin: 0; padding: 18px 0; list-style: none; counter-reset: line; border-radius: 16px; background: rgb(0 0 0 / 0.42); }
ol li { counter-increment: line; display: grid; grid-template-columns: 40px minmax(0, 1fr); padding: 3px 16px 3px 0; font-size: 0.8125rem; line-height: 1.8; }
ol li::before { content: counter(line); text-align: right; padding-right: 14px; font-family: var(--font-mono); color: rgb(255 255 255 / 0.36); }
ol code { overflow-wrap: anywhere; }

.tiers { list-style: none; margin: clamp(32px, 5vw, 56px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
.tiers li { padding: 22px; border-radius: 22px; }
.tiers h3 { color: inherit; margin-top: 14px; font-size: var(--text-lg); }
.tiers p { margin-top: 6px; font-size: var(--text-sm); color: var(--stage-dim); }
.state { display: inline-flex; align-items: center; gap: 8px; font-size: var(--text-xs); font-weight: 500; color: #8cc29e; }
.state i { width: 8px; height: 8px; border-radius: 50%; background: currentColor; }
.soon .state { color: var(--stage-hi); }
.soon .state i { background: transparent; border: 1.5px solid currentColor; }

@media (max-width: 960px) { .hero, .tiers { grid-template-columns: minmax(0, 1fr); } .stage { border-radius: 28px; } }
@media (max-width: 640px) { .tiers { --bleed: 24px; } }
@media (max-width: 520px) { .tiers { --bleed: 14px; } .stage { padding: 20px 14px; } .ctas .btn { width: 100%; } .term-head > svg { display: none; } }
@media (prefers-reduced-transparency: reduce) { .stage .glass { background: var(--stage-plate); } }
</style>
