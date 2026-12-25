<script setup lang="ts">
/** A round gauge. The ring fills from empty each time it is drawn. */
defineProps<{ value: number; size?: number; stroke?: number }>()
</script>

<template>
  <svg class="dial" :width="size ?? 84" :height="size ?? 84" viewBox="0 0 100 100" aria-hidden="true">
    <circle class="back" cx="50" cy="50" r="42" :stroke-width="stroke ?? 9" />
    <circle class="fill" cx="50" cy="50" r="42" :stroke-width="stroke ?? 9" pathLength="100" :style="{ '--v': Math.max(0, Math.min(100, value)) }" />
  </svg>
</template>

<style scoped>
.dial { display: block; transform: rotate(-90deg); overflow: visible; }
circle { fill: none; }
.back { stroke: color-mix(in oklab, currentColor 14%, transparent); }
.fill { stroke: var(--c, var(--color-accent)); stroke-linecap: round; stroke-dasharray: 100; stroke-dashoffset: calc(100 - var(--v)); animation: fill 1.3s cubic-bezier(0.3, 0.7, 0.2, 1) both; }
@keyframes fill { from { stroke-dashoffset: 100; } }
@media (prefers-reduced-motion: reduce) { .fill { animation: none; } }
</style>
