<script setup lang="ts">
/**
 * The whole team on screen at once, so nobody waits to be seen.
 * A spotlight then visits each person in order, for exactly the same time.
 */
import { onMounted, onUnmounted, ref } from 'vue'
import { team } from '@/content/team'
import { t } from '@/i18n'

const TURN = 2400 // milliseconds each person holds the spotlight

const grid = ref<HTMLElement | null>(null)
const active = ref(0)
const visible = ref(false)
const held = ref(false) // a mouse is resting on a card
const still = ref(false) // reduced motion: no spotlight
let io: IntersectionObserver | null = null

function next() {
  active.value = (active.value + 1) % team.length
}
function onEnter(e: PointerEvent, i: number) {
  if (e.pointerType !== 'mouse') return
  active.value = i
  held.value = true
}
function onLeave() {
  held.value = false
}

onMounted(() => {
  still.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  // Off screen the turn waits, then carries on with the same person.
  io = new IntersectionObserver(([e]) => (visible.value = !!e?.isIntersecting), { threshold: 0.4 })
  if (grid.value) io.observe(grid.value)
})
onUnmounted(() => io?.disconnect())
</script>

<template>
  <section id="team" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('The people', 'মানুষগুলো') }}</p>
        <h2 v-html="t('Meet the <em>team</em>', 'পরিচিত হন <em>টিমের</em> সঙ্গে')" />
      </div>

      <ul ref="grid" class="grid">
        <li v-for="(m, i) in team" :key="m.id" v-reveal="i * 90">
          <figure :class="{ on: !still && active === i }" @pointerenter="onEnter($event, i)" @pointerleave="onLeave" @click="active = i">
            <div class="photo">
              <img :src="`/team/${m.id}.jpg`" :alt="m.name" width="640" height="800" loading="lazy" decoding="async" />
              <!-- The bar is the timer: when it fills, the next person's turn starts. -->
              <i v-if="!still && active === i" class="turn" :class="{ wait: !visible || held }" :style="{ animationDuration: `${TURN}ms` }" aria-hidden="true" @animationend="next" />
            </div>
            <figcaption>
              <b>{{ m.name }}</b>
              <img class="flag" :src="`/flags/${m.country.code}.svg`" :alt="m.country.name" :title="m.country.name" width="26" height="17" />
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 14px; margin: 0; padding: 0; list-style: none; }
li { min-width: 0; }
figure { margin: 0; height: 100%; padding: 7px 7px 14px; border-radius: 24px; background: var(--color-paper-3); border: 1px solid var(--color-rule); box-shadow: 0 16px 32px -26px rgb(var(--shade) / 0.5); transition: transform 500ms var(--ease-out), box-shadow 500ms var(--ease-out), border-color 500ms var(--ease-out); }
figure.on { transform: translateY(-8px); border-color: var(--color-accent); box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 18%, transparent), 0 28px 40px -24px rgb(var(--shade) / 0.65); }
.photo { position: relative; overflow: hidden; border-radius: 18px; aspect-ratio: 4 / 5; background: var(--color-paper-2); }
.photo img { display: block; width: 100%; height: 100%; object-fit: cover; transition: scale 900ms var(--ease-out); }
.on .photo img { scale: 1.08; }
.turn { position: absolute; left: 10px; right: 10px; bottom: 8px; height: 4px; border-radius: 2px; background: #fff; box-shadow: 0 1px 4px rgb(0 0 0 / 0.45); transform-origin: left; animation: turn linear both; }
.turn.wait { animation-play-state: paused; }
@keyframes turn { from { transform: scaleX(0); } }
figcaption { display: grid; justify-items: center; align-content: start; gap: 8px; padding-top: 12px; text-align: center; }
figcaption b { font-weight: 600; font-size: var(--text-xs); line-height: 1.3; overflow-wrap: break-word; transition: color 500ms var(--ease-out); }
.on figcaption b { color: var(--color-accent); }
.flag { display: block; width: 26px; height: 17px; object-fit: cover; border-radius: 3px; box-shadow: 0 0 0 1px rgb(0 0 0 / 0.1); }
/* Three across, two down: all six still fit on one screen. */
@media (max-width: 999px) {
  .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); max-width: 600px; margin-inline: auto; }
  .sec-head { max-width: 600px; margin-inline: auto; }
}
@media (max-width: 640px) {
  .grid { gap: 8px; }
  figure { padding: 4px 4px 10px; border-radius: 16px; }
  figure.on { transform: translateY(-4px); }
  .photo { border-radius: 12px; }
  .turn { left: 6px; right: 6px; bottom: 5px; height: 3px; }
  figcaption { gap: 6px; padding-top: 8px; }
  figcaption b { font-size: 0.6875rem; }
  .flag { width: 22px; height: 14px; }
}
/* Small phones: tighter heading and square photos, so both rows still fit. */
@media (max-width: 640px) and (max-height: 700px) {
  .section { padding-block: 16px; }
  .sec-head { margin-bottom: 12px; }
  .sec-sub { display: none; }
  .photo { aspect-ratio: 1; }
  .photo img { object-position: 50% 15%; }
}
/* A phone on its side: one row of six. */
@media (max-width: 999px) and (max-height: 500px) {
  .grid { grid-template-columns: repeat(6, minmax(0, 1fr)); max-width: none; }
  .sec-head { max-width: none; margin-bottom: 12px; }
  .section { padding-block: 16px; }
  .photo { aspect-ratio: 1; }
  .photo img { object-position: 50% 15%; }
  .sec-sub { display: none; }
  .grid { gap: 8px; }
  figure { padding: 4px 4px 8px; border-radius: 16px; }
  figcaption { gap: 4px; padding-top: 6px; }
  figcaption b { font-size: 0.6875rem; }
  .flag { width: 22px; height: 14px; }
}
</style>
