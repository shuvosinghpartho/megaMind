<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import { faqItems } from '@/content/megamind'
</script>

<template>
  <section id="faq" class="section section--alt">
    <div class="wrap split">
      <div v-reveal class="sec-head">
        <h2>Questions</h2>
      </div>
      <div class="list">
        <details v-for="(f, i) in faqItems" :key="f.question" v-reveal="i * 80" :open="i === 0">
          <summary>{{ f.question }}<Plus :size="16" :stroke-width="1.5" class="plus" /></summary>
          <p>{{ f.answer }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
.list { border-top: 1px solid var(--color-rule-2); }
details { border-bottom: 1px solid var(--color-rule); interpolate-size: allow-keywords; }
details::details-content { height: 0; overflow: hidden; transition: height 350ms var(--ease-out), content-visibility 350ms allow-discrete; }
details[open]::details-content { height: auto; }
summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 16px; padding-block: 20px; font-weight: 500; font-size: var(--text-title); }
summary::-webkit-details-marker { display: none; }
.plus { flex-shrink: 0; color: var(--color-muted); transition: transform var(--dur-normal) var(--ease-out); }
details[open] .plus { transform: rotate(45deg); }
p { padding-bottom: 20px; color: var(--color-muted); }
</style>
