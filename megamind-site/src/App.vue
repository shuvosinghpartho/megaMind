<script setup lang="ts">
import { RouterView } from 'vue-router'
import AmbientLayer from '@/components/site/AmbientLayer.vue'
import SiteHeader from '@/components/site/SiteHeader.vue'
import CommandPalette from '@/components/shell/CommandPalette.vue'
import Toast from '@/components/shell/Toast.vue'
import DownloadModal from '@/components/shell/DownloadModal.vue'
</script>

<template>
  <div class="app-shell">
    <a class="skip" href="#content">Skip to content</a>
    <AmbientLayer />
    <SiteHeader />
    <main id="content" tabindex="-1"><RouterView /></main>
    <CommandPalette />
    <DownloadModal />
    <Toast />
  </div>
</template>

<style scoped>
.app-shell { display: flex; flex-direction: column; min-height: 100dvh; }
main { flex: 1; outline: none; }
.skip { position: fixed; left: 16px; top: -48px; z-index: 100; padding: 8px 16px; background: var(--color-ink); color: var(--color-paper); border-radius: var(--radius-sm); }
.skip:focus { top: 12px; }
</style>
