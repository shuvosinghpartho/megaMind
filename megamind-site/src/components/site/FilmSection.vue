<script setup lang="ts">
import ArchitectureFilm from '@/components/arch/ArchitectureFilm.vue'
import { t } from '@/i18n'
</script>

<template>
  <section id="film" class="stage-sec">
    <ArchitectureFilm />
    <div v-reveal class="title">
      <p class="eyebrow">{{ t('How it works', 'কীভাবে কাজ করে') }}</p>
      <h2 v-html="t('One recording. <em>One skill.</em>', 'একটি রেকর্ডিং। <em>একটি স্কিল।</em>')" />
    </div>
  </section>
</template>

<style scoped>
/* The whole screen belongs to the film. */
.stage-sec { position: relative; height: calc(100svh - var(--hdr-h) - 12px); min-height: 520px; overflow: hidden; }
.title { position: absolute; z-index: 2; left: max(20px, calc(50% - 560px)); top: 20px; pointer-events: none; }
[data-theme='light'] .title { --stage-ink: #17382a; --stage-hi: #2f7a4f; }
.title .eyebrow { margin-bottom: 8px; color: var(--stage-hi); }
.title h2 { font-size: clamp(1.75rem, 3.2vw, 2.75rem); color: var(--stage-ink); text-shadow: none; }
.title h2 :deep(em) { color: var(--stage-hi); }
@media (max-width: 640px) { .title { top: 16px; left: 20px; } }
</style>
