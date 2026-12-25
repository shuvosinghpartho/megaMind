<script setup lang="ts">
/** The promise, in six short phrases, running edge to edge. */
import { computed } from 'vue'
import { t } from '@/i18n'

const words = computed(() => [
  t('Learn once', 'একবার শেখে'),
  t('Reuse everywhere', 'সব জায়গায় ব্যবহার'),
  t('Zero tokens per screen', 'প্রতি স্ক্রিনে ০ টোকেন'),
  t('Nothing forgotten', 'কিছুই ভোলে না'),
  t('Memory that prunes itself', 'নিজে ছেঁটে নেওয়া মেমোরি'),
  t('Works on any app', 'যেকোনো অ্যাপে কাজ করে'),
])
</script>

<template>
  <div class="ticker" aria-hidden="true">
    <ul>
      <li v-for="(w, i) in [...words, ...words]" :key="i">{{ w }}</li>
    </ul>
  </div>
</template>
