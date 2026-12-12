<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { useDownloadModalStore } from '@/stores/downloadModal'
import { siteConfig } from '@/config/site.config'

const download = useDownloadModalStore()

const plans = [
  {
    name: 'Community', price: 'Free', note: `${siteConfig.license} · forever`, featured: false, cta: 'Download', action: 'download',
    items: ['Native app for macOS, Windows, Linux', 'CLI daemon & SDK', 'Unlimited local skills', 'Community support on GitHub'],
  },
  {
    name: 'Team', price: 'Early access', note: 'Pricing announced at launch', featured: true, cta: 'Join the waitlist', action: 'contact',
    items: ['Everything in Community', 'Shared skill library across teammates', 'Skill versioning & audit trail', 'Priority support'],
  },
  {
    name: 'Enterprise', price: 'Custom', note: 'Scoped to your environment', featured: false, cta: 'Contact sales', action: 'contact',
    items: ['Everything in Team', 'On-prem deployment & SSO', 'Custom perception fine-tuning', 'Dedicated engineer & SLA'],
  },
]
</script>

<template>
  <section id="pricing" class="section">
    <div class="wrap">
      <div v-reveal class="sec-head">
        <h2>Free to use, paid when your team needs more</h2>
        <p class="sec-sub">The core engine is open source. Paid plans add sharing and support.</p>
      </div>
      <div v-reveal class="plans card">
        <article v-for="p in plans" :key="p.name" class="lantern" :class="{ featured: p.featured }">
          <h3>{{ p.name }}</h3>
          <b class="price">{{ p.price }}</b>
          <span class="note">{{ p.note }}</span>
          <ul>
            <li v-for="it in p.items" :key="it"><Check :size="16" :stroke-width="1.5" />{{ it }}</li>
          </ul>
          <button v-if="p.action === 'download'" class="btn" @click="download.openModal()">{{ p.cta }}</button>
          <a v-else href="#contact" class="btn" :class="{ 'btn--primary': p.featured }">{{ p.cta }}</a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.plans { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); overflow: hidden; }
article { padding: 32px 24px; display: flex; flex-direction: column; }
article + article { border-left: 1px solid var(--color-rule); }
article.featured { background: var(--color-accent-soft); }
.price { font: 400 2.5rem/1.1 var(--font-serif); letter-spacing: -0.02em; margin-top: 16px; }
.note { color: var(--color-muted); font-size: var(--text-xs); margin-top: 4px; }
ul { list-style: none; margin: 24px 0; padding: 24px 0 0; border-top: 1px solid var(--color-rule-2); display: grid; gap: 12px; align-content: start; flex: 1; }
li { display: grid; grid-template-columns: 16px 1fr; gap: 8px; font-size: var(--text-sm); color: var(--color-ink-2); }
li svg { color: var(--color-accent); margin-top: 4px; }
@media (max-width: 900px) { .plans { grid-template-columns: minmax(0, 1fr); } article + article { border-left: 0; border-top: 1px solid var(--color-rule); } }
</style>
