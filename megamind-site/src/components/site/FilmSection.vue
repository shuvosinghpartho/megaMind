<script setup lang="ts">
import ArchitectureFilm from '@/components/arch/ArchitectureFilm.vue'
</script>

<template>
  <section id="film" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>From one screen recording to a reusable skill</h2>
        <p class="sec-sub">The eight steps of the pipeline, as a short animated walkthrough. It shows the design; only the first two steps are being built now.</p>
      </div>
      <ArchitectureFilm v-reveal="100" />
    </div>
  </section>
</template>
