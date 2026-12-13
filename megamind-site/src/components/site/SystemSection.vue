<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SystemMap from '@/components/arch/SystemMap.vue'
</script>

<template>
  <section id="system" class="section section--alt">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>Six parts, each with one job</h2>
        <p class="sec-sub">Select a part to see what goes in, what comes out and how far along it is.</p>
      </div>
      <SystemMap v-reveal="100" />
      <RouterLink class="btn btn--lg more" to="/architecture">Open the full architecture</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.more { margin-top: 32px; border-radius: 999px; }
</style>
