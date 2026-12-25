<script setup lang="ts">
import { computed } from 'vue'
import { siteConfig } from '@/config/site.config'
import { t } from '@/i18n'

const year = new Date().getFullYear()
const cols = computed(() => [
  { h: t('Project', 'প্রজেক্ট'), l: [[t('How it works', 'কীভাবে কাজ করে'), '/#film'], [t('Results', 'ফলাফল'), '/#results'], [t('Roadmap', 'রোডম্যাপ'), '/#roadmap'], [t('FAQ', 'প্রশ্নোত্তর'), '/#faq']] },
  { h: t('Source', 'সোর্স'), l: [[t('Get MEGAMIND', 'MEGAMIND নিন'), '/#get'], ['GitHub', siteConfig.repoUrl], [t('Questions', 'প্রশ্ন'), `${siteConfig.repoUrl}/issues`]] },
  { h: t('Contact', 'যোগাযোগ'), l: [[t('Team', 'টিম'), '/#team'], ...(siteConfig.contactEmail ? [[t('Email us', 'ইমেইল করুন'), `mailto:${siteConfig.contactEmail}`]] : [])] },
])
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <div class="top">
        <div class="about">
          <b>MEGAMIND</b>
          <p>{{ t('Learns a task once. Never forgets it.', 'একবার কাজ শেখে। কখনো ভোলে না।') }}</p>
        </div>
        <nav v-for="c in cols" :key="c.h" :aria-label="c.h">
          <h4>{{ c.h }}</h4>
          <a v-for="[label, href] in c.l" :key="href" :href="href" :target="href!.startsWith('http') ? '_blank' : undefined" rel="noopener noreferrer">{{ label }}</a>
        </nav>
      </div>
      <div class="bottom">
        <span>© {{ year }} MEGAMIND</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot { border-top: 1px dashed var(--color-rule-2); padding-block: 64px 32px; background: var(--section-alt); }
.top { display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: 40px; padding-bottom: 40px; }
.about b { font: 400 var(--text-xl)/1 var(--font-serif); display: block; margin-bottom: 8px; }
.about p { color: var(--color-muted); font-size: var(--text-sm); max-width: 36ch; }
nav { display: grid; align-content: start; gap: 8px; }
h4 { font: 500 0.75rem/1 var(--font-mono); letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-accent); margin-bottom: 8px; }
nav a { color: var(--color-muted); text-decoration: none; font-size: var(--text-sm); width: fit-content; }
nav a:hover { color: var(--color-ink); }
.bottom { padding-top: 24px; border-top: 1px dashed var(--color-rule-2); color: var(--color-muted); font-size: var(--text-xs); }
@media (max-width: 760px) { .top { grid-template-columns: 1fr 1fr; } .about { grid-column: 1 / -1; } }
@media (max-width: 640px) { .foot { padding-block: 40px 24px; } .top { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 12px; padding-bottom: 24px; } .bottom { padding-right: 56px; } }
@media (max-width: 1080px) { nav { gap: 0; } nav a { display: flex; align-items: center; min-height: 44px; min-width: 44px; } }
</style>
