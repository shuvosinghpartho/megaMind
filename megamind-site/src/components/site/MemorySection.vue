<script setup lang="ts">
import MemoryLab from '@/components/arch/MemoryLab.vue'
import { t } from '@/i18n'
</script>

<template>
  <section id="memory" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('Skill memory', 'স্কিল মেমোরি') }}</p>
        <h2 v-html="t('Two tasks, <em>one “Log in”</em>', 'দুই কাজ, <em>একটি “লগ ইন”</em>')" />
      </div>
      <MemoryLab v-reveal="100" />
    </div>
  </section>
</template>
