<script setup lang="ts">
import { useToastStore } from '@/stores/toast'

const store = useToastStore()
</script>

<template>
  <Teleport to="body">
    <div class="toast-container" aria-live="polite">
      <TransitionGroup name="toast">
        <div
          v-for="toast in store.toasts"
          :key="toast.id"
          class="toast"
          :class="toast.type"
          @click="store.remove(toast.id)"
        >
          {{ toast.message }}
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-container { position: fixed; right: 16px; bottom: calc(16px + var(--tabbar-h)); z-index: 10000; display: flex; flex-direction: column; gap: 8px; }
.toast { max-width: 320px; padding: 12px 16px; cursor: pointer; font-size: var(--text-sm); background: var(--color-ink); color: var(--color-paper); border-radius: var(--radius-pill); box-shadow: var(--shadow-md); }
.toast.error { background: var(--color-bad); }
.toast-enter-active, .toast-leave-active { transition: opacity var(--dur-normal) var(--ease-out), transform var(--dur-normal) var(--ease-out); }
.toast-enter-from, .toast-leave-to { opacity: 0; transform: translateY(12px); }
</style>
