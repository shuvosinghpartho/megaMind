<script setup lang="ts">
import { siteConfig } from '@/config/site.config'
const year = new Date().getFullYear()
const cols = [
  { h: 'Project', l: [['How it works', '/#film'], ['Architecture', '/architecture'], ['Roadmap', '/#roadmap'], ['FAQ', '/#faq']] },
  { h: 'Source', l: [['Get MEGAMIND', '/#get'], ['GitHub', siteConfig.repoUrl], ['Issues', `${siteConfig.repoUrl}/issues`]] },
  { h: 'Contact', l: [['Follow the project', '/#contact'], ...(siteConfig.contactEmail ? [['Email us', `mailto:${siteConfig.contactEmail}`]] : [])] },
]
</script>

<template>
  <footer class="foot">
    <div class="wrap">
      <div class="top">
        <div class="about">
          <b>MEGAMIND</b>
          <p>{{ siteConfig.tagline }}</p>
        </div>
        <nav v-for="c in cols" :key="c.h" :aria-label="c.h">
          <h4>{{ c.h }}</h4>
          <a v-for="[label, href] in c.l" :key="label" :href="href" :target="href.startsWith('http') ? '_blank' : undefined" rel="noopener noreferrer">{{ label }}</a>
        </nav>
      </div>
      <div class="bottom">
        <span>© {{ year }} MEGAMIND, a research project. {{ siteConfig.license ? `Released under the ${siteConfig.license}.` : 'License not yet decided.' }}</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.foot { border-top: 1px solid var(--color-rule); padding-block: 64px 32px; background: var(--section-alt); }
.top { display: grid; grid-template-columns: 1.6fr repeat(3, 1fr); gap: 40px; padding-bottom: 40px; }
.about b { font-weight: 600; font-size: var(--text-lg); display: block; margin-bottom: 8px; }
.about p { color: var(--color-muted); font-size: var(--text-sm); max-width: 36ch; }
nav { display: grid; align-content: start; gap: 8px; }
h4 { font-size: var(--text-sm); margin-bottom: 8px; }
nav a { color: var(--color-muted); text-decoration: none; font-size: var(--text-sm); width: fit-content; }
nav a:hover { color: var(--color-ink); }
.bottom { padding-top: 24px; border-top: 1px solid var(--color-rule); color: var(--color-muted); font-size: var(--text-xs); }
@media (max-width: 760px) { .top { grid-template-columns: 1fr 1fr; } .about { grid-column: 1 / -1; } }
@media (max-width: 640px) { .foot { padding-block: 40px 24px; } .top { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px 12px; padding-bottom: 24px; } .bottom { padding-right: 56px; } }
@media (max-width: 1080px) { nav { gap: 0; } nav a { display: flex; align-items: center; min-height: 44px; min-width: 44px; } }
</style>
