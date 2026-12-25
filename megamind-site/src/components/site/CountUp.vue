<script setup lang="ts">
/** A number that counts up the first time it scrolls into view. */
import { onMounted, onUnmounted, ref } from 'vue'
import { num } from '@/i18n'

const props = withDefaults(defineProps<{ to: number; decimals?: number; suffix?: string }>(), { decimals: 0, suffix: '' })
const shown = ref(0)
const el = ref<HTMLElement | null>(null)
let io: IntersectionObserver | null = null
let frame = 0

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    shown.value = props.to
    return
  }
  io = new IntersectionObserver(([e]) => {
    if (!e?.isIntersecting) return
    io?.disconnect()
    const t0 = performance.now()
    const run = (now: number) => {
      const k = Math.min(1, (now - t0) / 1400)
      shown.value = props.to * (1 - Math.pow(1 - k, 3))
      if (k < 1) frame = requestAnimationFrame(run)
    }
    frame = requestAnimationFrame(run)
  }, { threshold: 0.4 })
  if (el.value) io.observe(el.value)
})
onUnmounted(() => {
  io?.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<template><span ref="el">{{ num(shown.toFixed(decimals)) }}{{ suffix }}</span></template>
