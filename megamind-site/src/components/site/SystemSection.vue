<script setup lang="ts">
import SystemMap from '@/components/arch/SystemMap.vue'
import { t } from '@/i18n'
</script>

<template>
  <section id="system" class="section section--wash">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('System map', 'সিস্টেম ম্যাপ') }}</p>
        <h2 v-html="t('Six parts, <em>one job each</em>', 'ছয় অংশ, <em>প্রতিটির একটি কাজ</em>')" />
      </div>
      <SystemMap v-reveal="100" />
    </div>
  </section>
</template>

<style scoped>
.more { margin-top: 32px; border-radius: 999px; }
</style>
