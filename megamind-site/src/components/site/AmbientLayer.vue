<script setup lang="ts">
/** Slow drifting dust motes in lamp light, plus the pointer position for the lantern effect. */
import { onMounted, onUnmounted, ref } from 'vue'

const canvas = ref<HTMLCanvasElement | null>(null)
let frame = 0
let cleanup = () => {}

function lantern(e: PointerEvent) {
  const el = (e.target as Element).closest?.('.card, .lantern') as HTMLElement | null
  if (!el) return
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

onMounted(() => {
  window.addEventListener('pointermove', lantern, { passive: true })

  const c = canvas.value
  const ctx = c?.getContext('2d')
  if (!c || !ctx || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  let w = 0
  let h = 0
  let rgb = ''
  const readColor = () => (rgb = getComputedStyle(document.documentElement).getPropertyValue('--mote').trim().split(/\s+/).join(','))
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio, 2)
    w = window.innerWidth
    h = window.innerHeight
    c.width = w * dpr
    c.height = h * dpr
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  readColor()
  const themeWatch = new MutationObserver(readColor)
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

  const motes = Array.from({ length: Math.min(48, Math.round(w / 28)) }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 0.8 + Math.random() * 2.2,
    rise: 0.08 + Math.random() * 0.22,
    phase: Math.random() * Math.PI * 2,
  }))

  const draw = (t: number) => {
    ctx.clearRect(0, 0, w, h)
    for (const m of motes) {
      m.y -= m.rise
      if (m.y < -10) {
        m.y = h + 10
        m.x = Math.random() * w
      }
      const x = m.x + Math.sin(t / 2600 + m.phase) * 18
      const glow = 0.45 + 0.35 * Math.sin(t / 1100 + m.phase * 3)
      ctx.fillStyle = `rgba(${rgb},${glow * 0.16})`
      ctx.beginPath()
      ctx.arc(x, m.y, m.r * 3.4, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = `rgba(${rgb},${glow})`
      ctx.beginPath()
      ctx.arc(x, m.y, m.r * 0.8, 0, Math.PI * 2)
      ctx.fill()
    }
    frame = requestAnimationFrame(draw)
  }
  frame = requestAnimationFrame(draw)
  window.addEventListener('resize', resize)
  cleanup = () => {
    themeWatch.disconnect()
    window.removeEventListener('resize', resize)
  }
})

onUnmounted(() => {
  cancelAnimationFrame(frame)
  cleanup()
  window.removeEventListener('pointermove', lantern)
})
</script>

<template>
  <canvas ref="canvas" class="motes" aria-hidden="true" />
</template>

<style scoped>
.motes { position: fixed; inset: 0; width: 100%; height: 100%; z-index: 40; pointer-events: none; opacity: 0.7; }
:global([data-theme='light'] .motes) { z-index: -1; opacity: 0.55; }
</style>
