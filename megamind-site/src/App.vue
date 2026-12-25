<script setup lang="ts">
import { RouterView } from 'vue-router'
import AmbientLayer from '@/components/site/AmbientLayer.vue'
import SiteHeader from '@/components/site/SiteHeader.vue'
import TabBar from '@/components/shell/TabBar.vue'
import BackToTop from '@/components/site/BackToTop.vue'
import CommandPalette from '@/components/shell/CommandPalette.vue'
import Toast from '@/components/shell/Toast.vue'
import { t } from '@/i18n'
</script>

<template>
  <div class="app-shell">
    <a class="skip" href="#content">{{ t('Skip to content', 'মূল অংশে যান') }}</a>
    <AmbientLayer />
    <SiteHeader />
    <main id="content" tabindex="-1"><RouterView /></main>
    <TabBar />
    <BackToTop />
    <CommandPalette />
    <Toast />
  </div>
</template>

<style scoped>
.app-shell { display: flex; flex-direction: column; min-height: 100dvh; padding-bottom: var(--tabbar-h); }
main { flex: 1; outline: none; }
/* Screens fade in when you switch between them. */
main > * { animation: screen-in 260ms var(--ease-out); }
@keyframes screen-in { from { opacity: 0; } }
.skip { position: fixed; left: 16px; top: -48px; z-index: 100; padding: 8px 16px; background: var(--color-ink); color: var(--color-paper); border-radius: var(--radius-sm); }
.skip:focus { top: 12px; }
</style>
