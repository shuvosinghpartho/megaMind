<script setup lang="ts">
import IconScanner from './IconScanner.vue'
import { t } from '@/i18n'
</script>

<template>
  <section id="progress" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <p class="eyebrow">{{ t('Live demo', 'লাইভ ডেমো') }}</p>
        <h2 v-html="t('See it <em>work</em>', 'নিজের চোখে <em>দেখুন</em>')" />
      </div>

      <IconScanner v-reveal="120" />
    </div>
  </section>
</template>
