<script setup lang="ts">
/** A small skill tree that grows leaf by leaf when it scrolls into view. */
const leaves = [
  [96, 132, -40], [150, 118, 35], [70, 96, -55], [172, 84, 50],
  [98, 62, -30], [146, 52, 25], [121, 34, 0],
] as const
</script>

<template>
  <svg v-reveal class="sapling" viewBox="0 0 240 220" aria-hidden="true">
    <g class="stem" fill="none">
      <path pathLength="1" d="M121 196C118 160 126 130 121 100S118 60 121 38" />
      <path pathLength="1" style="--d: 500ms" d="M122 160C112 148 104 140 96 132M121 142C132 132 142 124 150 118" />
      <path pathLength="1" style="--d: 800ms" d="M121 118C104 114 84 108 70 96M122 108C140 104 160 96 172 84" />
      <path pathLength="1" style="--d: 1100ms" d="M120 82C112 76 104 70 98 62M120 70C130 66 140 60 146 52" />
    </g>
    <g v-for="([x, y, r], i) in leaves" :key="i" :transform="`translate(${x} ${y}) rotate(${r})`">
      <path class="leaf" :style="{ '--d': `${900 + i * 180}ms` }" d="M0 0C-9 -5 -9 -17 0 -24C9 -17 9 -5 0 0Z" />
    </g>
    <path class="pot" d="M92 196h58l-8 22h-42z" />
  </svg>
</template>

<style scoped>
.sapling { display: block; width: 220px; margin-top: 32px; overflow: visible; }
.stem path { stroke: var(--color-accent); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1; transition: stroke-dashoffset 900ms var(--ease-out) var(--d, 100ms); }
.pot { fill: var(--color-ember); }
.leaf { fill: var(--color-accent); transform-box: fill-box; transform-origin: 50% 100%; transition: transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1) var(--d); animation: sway 4.5s ease-in-out var(--d) infinite; }
.sapling.reveal:not(.is-in) .stem path { stroke-dashoffset: 1; }
.sapling.reveal:not(.is-in) .leaf { transform: scale(0); }
@keyframes sway { 50% { rotate: 7deg; } }
</style>
