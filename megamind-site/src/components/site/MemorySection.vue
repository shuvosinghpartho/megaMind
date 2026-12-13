<script setup lang="ts">
import MemoryLab from '@/components/arch/MemoryLab.vue'
</script>

<template>
  <section id="memory" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>Two tasks, one “Log in”</h2>
        <p class="sec-sub">Compound tasks are Big Trees. The atomic skills inside them are Small Trees, stored once and counted. Teach or forget a task and watch what stays.</p>
      </div>
      <MemoryLab v-reveal="100" />
    </div>
  </section>
</template>
