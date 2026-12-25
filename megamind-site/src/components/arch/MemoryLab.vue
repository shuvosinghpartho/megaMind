<script setup lang="ts">
/**
 * A simulation of the memory model. Four tasks share six skills. Each task has its own colour, and a skill carries one dot
 * of that colour for every task that uses it, so "Log in" visibly gathers all four. Teach or forget a task and watch the
 * counts change. Skills nobody uses any more wilt away.
 */
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { Check, Plus } from 'lucide-vue-next'
import { t, tr, num, type Tx } from '@/i18n'

const skills: { id: string; name: Tx }[] = [
  { id: 'login', name: { en: 'Log in', bn: 'লগ ইন' } }, { id: 'type', name: { en: 'Type text', bn: 'লেখা টাইপ' } }, { id: 'attach', name: { en: 'Attach media', bn: 'মিডিয়া জোড়া' } },
  { id: 'publish', name: { en: 'Publish', bn: 'পাবলিশ' } }, { id: 'save', name: { en: 'Save', bn: 'সেভ' } }, { id: 'export', name: { en: 'Export file', bn: 'ফাইল এক্সপোর্ট' } },
]
const tasks = [
  { id: 'fb', name: { en: 'FB post (web)', bn: 'FB পোস্ট (ওয়েব)' } as Tx, tone: 'sky', uses: ['login', 'type', 'attach', 'publish'] },
  { id: 'insta', name: { en: 'Insta post (app)', bn: 'Insta পোস্ট (অ্যাপ)' } as Tx, tone: 'peach', uses: ['login', 'attach', 'type', 'publish'] },
  { id: 'invoice', name: { en: 'Upload invoice', bn: 'ইনভয়েস আপলোড' } as Tx, tone: 'lilac', uses: ['login', 'attach', 'save'] },
  { id: 'report', name: { en: 'Weekly report', bn: 'সাপ্তাহিক রিপোর্ট' } as Tx, tone: 'rose', uses: ['login', 'export', 'save'] },
]
const script = [
  { learned: [], note: { en: 'Memory starts empty.', bn: 'মেমোরি শুরুতে ফাঁকা।' } },
  { learned: ['fb'], note: { en: 'Learns a web post: four skills stored.', bn: 'ওয়েব পোস্ট শেখে: চারটি স্কিল জমা।' } },
  { learned: ['fb', 'insta'], note: { en: 'Learns an app post: nothing new to store.', bn: 'অ্যাপ পোস্ট শেখে: নতুন কিছু জমা করতে হয় না।' } },
  { learned: ['fb', 'insta', 'invoice'], note: { en: 'Learns an invoice: only Save is new.', bn: 'ইনভয়েস শেখে: শুধু সেভ নতুন।' } },
  { learned: ['fb', 'insta', 'invoice', 'report'], note: { en: 'Learns a report: only Export is new.', bn: 'রিপোর্ট শেখে: শুধু এক্সপোর্ট নতুন।' } },
  { learned: ['insta', 'invoice', 'report'], note: { en: 'Forgets the web post: its skills are still used.', bn: 'ওয়েব পোস্ট ভোলে: স্কিলগুলো এখনও ব্যবহৃত।' } },
  { learned: ['invoice', 'report'], note: { en: 'Forgets the app post: two skills reach zero and are pruned.', bn: 'অ্যাপ পোস্ট ভোলে: দুটি স্কিল শূন্য হয়ে ছাঁটা পড়ে।' } },
  { learned: ['report'], note: { en: 'Forgets the invoice: Attach media is pruned.', bn: 'ইনভয়েস ভোলে: মিডিয়া জোড়া ছাঁটা পড়ে।' } },
]
const STEP = 1900

// Shown as is when motion is reduced: two tasks sharing one set of skills.
const learned = ref(['fb', 'insta'])
const note = ref<Tx>(script[2]!.note)
const stepNow = ref(2)
const paused = ref(false)
const root = ref<HTMLElement | null>(null)
let step = -1
let visible = false
let timer = 0
let io: IntersectionObserver | null = null

function schedule(delay: number) {
  clearTimeout(timer)
  if (visible && !paused.value) timer = window.setTimeout(advance, delay)
}
function advance() {
  step = (step + 1) % script.length
  stepNow.value = step
  learned.value = script[step]!.learned
  note.value = script[step]!.note
  schedule(STEP)
}
function jump(i: number) {
  step = i
  stepNow.value = i
  learned.value = script[i]!.learned
  note.value = script[i]!.note
  schedule(STEP)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) paused.value = true
  io = new IntersectionObserver(([e]) => {
    visible = !!e?.isIntersecting
    if (visible) schedule(200)
    else clearTimeout(timer)
  }, { threshold: 0.3 })
  if (root.value) io.observe(root.value)
})
onUnmounted(() => {
  clearTimeout(timer)
  io?.disconnect()
})

const active = computed(() => tasks.filter((t) => learned.value.includes(t.id)))
const users = (id: string) => active.value.filter((t) => t.uses.includes(id))
const count = (id: string) => users(id).length
const stored = computed(() => skills.filter((s) => count(s.id) > 0).length)
const copied = computed(() => active.value.reduce((n, t) => n + t.uses.length, 0))
const saved = computed(() => (copied.value ? Math.round((1 - stored.value / copied.value) * 100) : 0))

function toggle(id: string) {
  learned.value = learned.value.includes(id) ? learned.value.filter((x) => x !== id) : [...learned.value, id]
  note.value = learned.value.includes(id) ? { en: 'You taught it a task.', bn: 'আপনি একটি কাজ শেখালেন।' } : { en: 'You made it forget a task.', bn: 'আপনি একটি কাজ ভোলালেন।' }
  schedule(STEP * 1.6)
}
const tx = (i: number) => 90 + i * 180
const sx = (i: number) => 62 + i * 119
function edge(task: number, skill: string) {
  const x = sx(skills.findIndex((s) => s.id === skill))
  return `M${tx(task)} 78C${tx(task)} 150 ${x} 140 ${x} 218`
}
// One dot per task that uses a skill, laid out in a row centred under the skill.
const dotX = (i: number, n: number, k: number) => sx(i) + (k - (n - 1) / 2) * 15
</script>

<template>
  <div ref="root" class="lab canvas">
    <div class="auto">
      <p :key="tr(note)" class="note-line" :aria-live="paused ? 'polite' : 'off'">{{ tr(note) }}</p>
      <ol class="strip" aria-label="Steps">
        <li v-for="(_, i) in script" :key="i"><button :class="{ on: stepNow === i, done: stepNow > i }" :aria-label="`${i + 1}`" :aria-current="stepNow === i ? 'step' : undefined" @click="jump(i)" /></li>
      </ol>
    </div>

    <div class="tasks" role="group" aria-label="Tasks">
      <button v-for="tk in tasks" :key="tk.id" :class="`t-${tk.tone}`" :aria-pressed="learned.includes(tk.id)" @click="toggle(tk.id)">
        <Check v-if="learned.includes(tk.id)" :size="15" :stroke-width="2.5" /><Plus v-else :size="15" />{{ tr(tk.name) }}
      </button>
    </div>

    <div class="scroll">
      <svg viewBox="0 0 720 330" role="img" :aria-label="`${active.length} / ${stored}`">
        <g v-for="(tk, i) in tasks" :key="tk.id" :class="`t-${tk.tone}`">
          <template v-for="(u, n) in tk.uses" :key="u">
            <path class="edge" :class="{ off: !learned.includes(tk.id) }" pathLength="1" :d="edge(i, u)" />
            <path
              v-if="learned.includes(tk.id)" class="sap" pathLength="1" :d="edge(i, u)"
              :style="{ animationDelay: `${i * 130 + n * 90}ms` }"
            />
          </template>
          <g class="big" :class="{ off: !learned.includes(tk.id) }" @click="toggle(tk.id)">
            <rect :x="tx(i) - 78" y="28" width="156" height="50" rx="14" />
            <text class="cap" :x="tx(i)" y="46">{{ t('BIG TREE', 'বড় গাছ') }}</text>
            <text class="nm" :x="tx(i)" y="65">{{ tr(tk.name) }}</text>
          </g>
        </g>

        <g v-for="(s, i) in skills" :key="s.id" class="small" :class="{ off: count(s.id) === 0, shared: count(s.id) > 1 }">
          <rect v-if="count(s.id) > 1" :key="`halo-${count(s.id)}`" class="halo" :x="sx(i) - 54" y="218" width="108" height="42" rx="21" />
          <rect class="pill" :x="sx(i) - 52" y="220" width="104" height="38" rx="19" />
          <text class="nm" :x="sx(i)" y="244">{{ tr(s.name) }}</text>
          <circle
            v-for="(u, k) in users(s.id)" :key="u.id" class="dot" :class="`t-${u.tone}`"
            :cx="dotX(i, users(s.id).length, k)" cy="280" r="5.5"
          />
          <g :key="count(s.id)" class="stamp" :transform="`translate(${sx(i)} 308)`">
            <text class="count">{{ count(s.id) ? `×${num(count(s.id))}` : t('pruned', 'ছাঁটা') }}</text>
          </g>
        </g>
      </svg>
    </div>

    <ul class="compact">
      <li v-for="s in skills" :key="s.id" :class="{ off: !count(s.id), shared: count(s.id) > 1 }">
        <span class="nm">{{ tr(s.name) }}</span>
        <span class="dots"><i v-for="u in users(s.id)" :key="u.id" :class="`t-${u.tone}`" /></span>
        <b :key="count(s.id)">{{ count(s.id) ? `×${num(count(s.id))}` : t('pruned', 'ছাঁটা') }}</b>
      </li>
    </ul>

    <div class="tally">
      <p><b :key="stored">{{ num(stored) }}</b><span>{{ t('stored, shared', 'জমা, শেয়ার করে') }}</span></p>
      <p><b :key="copied">{{ num(copied) }}</b><span>{{ t('if each task kept a copy', 'প্রতি কাজে আলাদা কপি হলে') }}</span></p>
      <div class="meter" :aria-label="`${saved}%`">
        <i><u :style="{ width: `${saved}%` }" /></i>
        <span><b :key="saved">{{ num(saved) }}%</b> {{ t('saved', 'সাশ্রয়') }}</span>
      </div>
      <p class="tag">{{ t('Interactive', 'ইন্টারঅ্যাকটিভ') }}</p>
    </div>
  </div>
</template>

<style scoped>
.lab { padding: clamp(16px, 3vw, 32px); min-width: 0; }

/* One colour per task. The same four hues run through the chips, the branches, the dots and the meter. */
.t-sky { --c: var(--stroke-sky); --bg: var(--tint-sky); --ink: var(--tint-sky-ink); }
.t-peach { --c: var(--stroke-peach); --bg: var(--tint-peach); --ink: var(--tint-peach-ink); }
.t-lilac { --c: var(--stroke-lilac); --bg: var(--tint-lilac); --ink: var(--tint-lilac-ink); }
.t-rose { --c: var(--stroke-rose); --bg: var(--tint-rose); --ink: var(--tint-rose-ink); }

.auto { display: flex; align-items: center; gap: 14px; margin-bottom: 16px; }
.note-line { flex: 1; min-width: 0; min-height: 3em; display: flex; align-items: center; font: 400 clamp(1.0625rem, 1.8vw, 1.25rem)/1.4 var(--font-serif); color: var(--color-ink); animation: note-in 350ms var(--ease-out); }
@keyframes note-in { from { opacity: 0; transform: translateY(8px); } }
.strip { flex: none; display: flex; gap: 4px; list-style: none; margin: 0; padding: 0; }
.strip button { display: block; width: 18px; height: 18px; padding: 0; border: 0; background: none; cursor: pointer; position: relative; }
.strip button::before { content: ''; position: absolute; left: 4px; right: 4px; top: 7px; height: 4px; border-radius: 4px; background: var(--color-rule-2); transition: background 300ms, left 300ms var(--ease-out), right 300ms var(--ease-out); }
.strip button.done::before { background: color-mix(in oklab, var(--color-accent) 45%, var(--color-rule-2)); }
.strip button.on::before { background: var(--color-accent); left: 0; right: 0; }

.tasks { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 8px; }
.tasks button { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 16px 0 12px; border-radius: 999px; border: 1px dashed color-mix(in oklab, var(--c) 55%, transparent); background: transparent; color: var(--color-muted); font: 500 var(--text-sm) var(--font-display); cursor: pointer; transition: background var(--dur-normal) var(--ease-out), color var(--dur-normal) var(--ease-out), transform var(--dur-fast) var(--ease-out); }
.tasks button:hover { transform: translateY(-1px); }
.tasks button[aria-pressed='true'] { border-style: solid; border-color: var(--c); background: var(--bg); color: var(--ink); }
.tasks svg { color: var(--c); }

.scroll > svg { display: block; width: 100%; overflow: visible; }
text { text-anchor: middle; fill: var(--color-ink); font-family: var(--font-display); }
.nm { font-size: 13.5px; font-weight: 500; }
.cap { font: 500 9px var(--font-mono); letter-spacing: 0.12em; fill: var(--ink); opacity: 0.7; }

/* Branches grow out of a task into each skill it uses, and a bead of sap runs down them in the task's colour. */
.edge { fill: none; stroke: var(--c); stroke-width: 2; opacity: 0.6; stroke-linecap: round; stroke-dasharray: 1; transition: stroke-dashoffset 800ms var(--ease-out), opacity 400ms; }
.edge.off { stroke-dashoffset: 1; opacity: 0; }
.sap { fill: none; stroke: var(--c); stroke-width: 4.5; stroke-linecap: round; stroke-dasharray: 0.045 1.3; stroke-dashoffset: 0.045; animation: sap 1.8s cubic-bezier(0.45, 0, 0.35, 1) infinite both; filter: drop-shadow(0 0 3px var(--c)); }
@keyframes sap { from { stroke-dashoffset: 0.045; } to { stroke-dashoffset: -1; } }

.big { cursor: pointer; transform-box: fill-box; transform-origin: center top; transition: opacity 400ms; }
.big rect { fill: var(--bg); stroke: var(--c); stroke-width: 1.5; }
.big .nm { fill: var(--ink); }
.big:not(.off) { animation: unfold 650ms cubic-bezier(0.34, 1.56, 0.64, 1); }
@keyframes unfold { from { transform: scale(0.7, 0.2); opacity: 0; } }
.big.off rect { fill: transparent; stroke-dasharray: 5 5; stroke-opacity: 0.55; }
.big.off text { fill: var(--color-muted); }

/* Skills. A shared skill wears a halo. One that nobody uses wilts and falls like a leaf. */
.small { transform-box: fill-box; transform-origin: center; transition: opacity 600ms, transform 900ms cubic-bezier(0.5, 0, 0.8, 1); }
.small .pill { fill: var(--color-paper-3); stroke: var(--color-rule-2); stroke-width: 1.5; transition: stroke 400ms, fill 400ms; }
.small.shared .pill { stroke: var(--color-accent); stroke-width: 2.25; fill: var(--color-accent-soft); }
.small .halo { fill: none; stroke: var(--color-accent); stroke-width: 2; opacity: 0; transform-box: fill-box; transform-origin: center; animation: halo 900ms var(--ease-out); }
@keyframes halo { from { opacity: 0.8; transform: scale(1); } to { opacity: 0; transform: scale(1.28, 1.6); } }
.small.off { opacity: 0.32; transform: translateY(14px) rotate(7deg); }
.small.off .pill { stroke-dasharray: 5 5; }
.dot { fill: var(--c); stroke: var(--color-paper-3); stroke-width: 2; transform-box: fill-box; transform-origin: center; animation: pop 500ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
@keyframes pop { from { transform: scale(0); } }
.count { font: 500 13px var(--font-mono); fill: var(--color-accent); }
.small.off .count { fill: var(--color-muted); font-size: 11px; }
/* The count lands like a rubber stamp. */
.stamp { }
.stamp > text { transform-box: fill-box; transform-origin: center; animation: stamp 520ms cubic-bezier(0.2, 1.5, 0.4, 1) both; }
@keyframes stamp { from { opacity: 0; transform: scale(2.2) rotate(-14deg); } 60% { opacity: 1; } }

.compact { display: none; list-style: none; margin: 8px 0 16px; padding: 0; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.compact li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 8px; align-items: center; padding: 10px 12px; border-radius: 14px; border: 1px solid var(--color-rule-2); background: var(--color-paper-3); font-size: var(--text-sm); transition: opacity 400ms, border-color 400ms, background 400ms; }
.compact li.shared { border-color: var(--color-accent); background: var(--color-accent-soft); }
.compact li.off { opacity: 0.45; border-style: dashed; }
.compact b { font: 500 var(--text-xs) var(--font-mono); color: var(--color-accent); display: inline-block; animation: pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1); }
.dots { grid-column: 1 / -1; display: flex; gap: 4px; min-height: 8px; }
.dots i { width: 9px; height: 9px; border-radius: 50%; background: var(--c); animation: pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1) both; }
@media (max-width: 640px) {
  .scroll { display: none; } .compact { display: grid; } .strip { display: none; }
  .tasks { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .tasks button { justify-content: flex-start; min-width: 0; min-height: 44px; padding-right: 10px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
}

.tally { display: flex; flex-wrap: wrap; gap: 12px 32px; align-items: center; border-top: 1px solid var(--color-rule); margin-top: 8px; padding-top: 20px; }
.tally p { display: flex; align-items: baseline; gap: 8px; font-size: var(--text-sm); color: var(--color-muted); margin: 0; }
.tally p b { font: 400 2.25rem/1 var(--font-serif); color: var(--color-ink); display: inline-block; animation: pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1); }
.meter { flex: 1 1 220px; display: grid; gap: 6px; min-width: 0; font-size: var(--text-xs); color: var(--color-muted); }
.meter i { display: block; height: 10px; border-radius: 99px; background: repeating-linear-gradient(135deg, var(--color-rule-2) 0 4px, transparent 4px 8px); overflow: hidden; }
.meter u { display: block; height: 100%; border-radius: inherit; background: var(--color-accent); transition: width 800ms var(--ease-out); }
.meter b { font: 500 var(--text-sm) var(--font-mono); color: var(--color-accent); display: inline-block; animation: pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1); }
.tally .tag { margin-left: auto; }
@media (max-width: 640px) { .tally .tag { margin-left: 0; } }

@media (prefers-reduced-motion: reduce) { .sap { display: none; } }
</style>
