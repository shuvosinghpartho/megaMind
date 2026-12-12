<template>
  <section class="section">
    <div class="wrap nf">
      <h1>This page was pruned</h1>
      <p class="msg">Nothing lives at this address</p>
      <RouterLink class="btn btn--primary btn--lg" to="/">Back to home</RouterLink>
      <Sapling />
    </div>
  </section>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import Sapling from '@/components/site/Sapling.vue'
</script>

<style scoped>
.nf { display: grid; justify-items: center; gap: 16px; text-align: center; }
.msg { color: var(--color-muted); font-size: var(--text-lead); margin-bottom: 8px; }
</style>
