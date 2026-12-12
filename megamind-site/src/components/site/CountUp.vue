<script setup lang="ts">
/** Counts a figure such as "95.4%" or "14.8 MB" up from zero once it scrolls into view. */
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps<{ value: string }>()
const el = ref<HTMLElement | null>(null)
const shown = ref(props.value)
let io: IntersectionObserver | null = null
let frame = 0

onMounted(() => {
  const match = /^([\d.]+)(.*)$/.exec(props.value)
  if (!el.value || !match || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const [, num = '0', unit = ''] = match
  const decimals = num.split('.')[1]?.length ?? 0
  io = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    io?.disconnect()
    const start = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1400)
      shown.value = (Number(num) * (1 - (1 - p) ** 3)).toFixed(decimals) + unit
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }, { threshold: 0.6 })
  io.observe(el.value)
})

onUnmounted(() => {
  io?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <span ref="el" :aria-label="value">{{ shown }}</span>
</template>
