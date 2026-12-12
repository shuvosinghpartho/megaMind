<script setup lang="ts">
import { computed, nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import { useDownloadModalStore } from '@/stores/downloadModal'
import { siteConfig } from '@/config/site.config'
import { useOS } from '@/composables/useOS'
import { useToastStore } from '@/stores/toast'

const modalStore = useDownloadModalStore()
const toastStore = useToastStore()
const { os } = useOS()

const activeTab = ref<'macos' | 'windows' | 'linux' | 'cli'>(
  os.value === 'windows' ? 'windows' : os.value === 'linux' ? 'linux' : 'macos'
)

// Sync with store selectedPlatform if set
if (modalStore.selectedPlatform) {
  activeTab.value = modalStore.selectedPlatform
}

const currentRelease = computed(() => siteConfig.releases[0])

const autoDetectedPlatform = computed(() => {
  if (os.value === 'macos') {
    return {
      name: 'macOS (Universal / Apple Silicon & Intel)',
      ext: '.dmg',
      size: currentRelease.value?.macos?.size || '54.2 MB',
      url: currentRelease.value?.macos?.url || `${siteConfig.repoUrl}/releases`,
      checksum: currentRelease.value?.macos?.checksum || 'sha256:8b4e72c81a9f023...',
      tab: 'macos' as const,
    }
  } else if (os.value === 'windows') {
    return {
      name: 'Windows 10 / 11 (64-bit Installer)',
      ext: '.exe',
      size: currentRelease.value?.windows?.size || '49.8 MB',
      url: currentRelease.value?.windows?.url || `${siteConfig.repoUrl}/releases`,
      checksum: currentRelease.value?.windows?.checksum || 'sha256:f12a93d04b8e719...',
      tab: 'windows' as const,
    }
  } else {
    return {
      name: 'Linux (Universal AppImage)',
      ext: '.AppImage',
      size: currentRelease.value?.linux?.size || '47.5 MB',
      url: currentRelease.value?.linux?.url || `${siteConfig.repoUrl}/releases`,
      checksum: currentRelease.value?.linux?.checksum || 'sha256:d891b2c7e03498a...',
      tab: 'linux' as const,
    }
  }
})

function copyText(text: string, label: string) {
  navigator.clipboard.writeText(text)
  toastStore.show(`Copied ${label} to clipboard!`, 'info')
}

function launchApp() {
  toastStore.show('Launching MEGAMIND Native Client...', 'info')
  window.location.href = `${siteConfig.deepLinkScheme}launch`
}

const dialog = ref<HTMLElement | null>(null)
let opener: HTMLElement | null = null

watch(() => modalStore.isOpen, async (open) => {
  document.documentElement.style.overflow = open ? 'hidden' : ''
  if (!open) {
    opener?.focus()
    return
  }
  opener = document.activeElement as HTMLElement | null
  activeTab.value = os.value === 'windows' ? 'windows' : os.value === 'linux' ? 'linux' : modalStore.selectedPlatform
  await nextTick()
  dialog.value?.focus()
})

function trapFocus(e: KeyboardEvent) {
  const items = [...(dialog.value?.querySelectorAll<HTMLElement>('a[href], button') ?? [])]
  const first = items[0]
  const last = items[items.length - 1]
  if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.value)) {
    e.preventDefault()
    last?.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first?.focus()
  }
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && modalStore.isOpen) {
    modalStore.closeModal()
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="modalStore.isOpen" class="modal-backdrop" @click="modalStore.closeModal()">
        <div ref="dialog" class="modal-dialog" role="dialog" aria-modal="true" aria-label="Download MEGAMIND" tabindex="-1" @click.stop @keydown.tab="trapFocus">
          <!-- Header -->
          <div class="modal-header">
            <div class="header-badge">
              {{ currentRelease?.version }}
            </div>
            <button class="close-btn" aria-label="Close dialog" @click="modalStore.closeModal()">
              ✕
            </button>
          </div>

          <!-- Title -->
          <div class="modal-intro">
            <h3 class="modal-title font-display">
              Download MEGAMIND
            </h3>
            <p class="modal-desc">
              Runs locally, and your recordings stay on your machine
            </p>
          </div>

          <!-- Recommended Download Banner -->
          <div class="recommended-card">
            <div class="recommended-meta">
              <span class="detected-pill">Detected for this device</span>
              <div class="rec-title-row">
                <div>
                  <h4 class="rec-title">{{ autoDetectedPlatform.name }}</h4>
                  <span class="rec-sub">{{ currentRelease?.version }} · {{ autoDetectedPlatform.size }} · Standalone Bundle</span>
                </div>
              </div>
            </div>

            <div class="rec-actions">
              <a
                :href="autoDetectedPlatform.url"
                target="_blank"
                class="btn-primary-glow"
                @click="toastStore.show('Starting download...', 'info')"
              >
                <span>Download {{ autoDetectedPlatform.ext }}</span>
                              </a>
              <button class="btn-secondary-glass" @click="launchApp">
                Open app
              </button>
            </div>
          </div>

          <!-- Platform Selector Tabs -->
          <div class="platform-tabs">
            <button
              class="tab-btn"
              :class="{ active: activeTab === 'macos' }"
              @click="activeTab = 'macos'"
            >
              macOS
            </button>
            <button
              class="tab-btn"
              :class="{ active: activeTab === 'windows' }"
              @click="activeTab = 'windows'"
            >
              Windows
            </button>
            <button
              class="tab-btn"
              :class="{ active: activeTab === 'linux' }"
              @click="activeTab = 'linux'"
            >
              Linux
            </button>
            <button
              class="tab-btn"
              :class="{ active: activeTab === 'cli' }"
              @click="activeTab = 'cli'"
            >
              CLI / Python
            </button>
          </div>

          <!-- Tab Content -->
          <div class="tab-pane">
            <!-- macOS Tab -->
            <div v-if="activeTab === 'macos'" class="tab-content">
              <div class="dl-options-grid">
                <a :href="currentRelease?.macos?.url" target="_blank" class="dl-option-card">
                  <div class="option-info">
                    <strong>Apple Silicon & Intel DMG</strong>
                    <span>macOS 12.0+ · {{ currentRelease?.macos?.size }}</span>
                  </div>
                  <span class="dl-tag">Download .dmg</span>
                </a>
              </div>

              <div class="cli-command-box">
                <div class="cli-label">
                  <span>Homebrew One-Liner</span>
                  <button class="copy-small" @click="copyText('brew install shuvosinghpartho/tap/megamind', 'Homebrew command')">
                    Copy
                  </button>
                </div>
                <code>brew install shuvosinghpartho/tap/megamind</code>
              </div>
            </div>

            <!-- Windows Tab -->
            <div v-if="activeTab === 'windows'" class="tab-content">
              <div class="dl-options-grid">
                <a :href="currentRelease?.windows?.url" target="_blank" class="dl-option-card">
                  <div class="option-info">
                    <strong>Windows 64-bit Installer</strong>
                    <span>Windows 10/11 · {{ currentRelease?.windows?.size }}</span>
                  </div>
                  <span class="dl-tag">Download .exe</span>
                </a>
              </div>

              <div class="cli-command-box">
                <div class="cli-label">
                  <span>Winget Package Manager</span>
                  <button class="copy-small" @click="copyText('winget install MegaMind.Agent', 'Winget command')">
                    Copy
                  </button>
                </div>
                <code>winget install MegaMind.Agent</code>
              </div>
            </div>

            <!-- Linux Tab -->
            <div v-if="activeTab === 'linux'" class="tab-content">
              <div class="dl-options-grid">
                <a :href="currentRelease?.linux?.url" target="_blank" class="dl-option-card">
                  <div class="option-info">
                    <strong>Universal Linux AppImage</strong>
                    <span>Ubuntu, Fedora, Arch · {{ currentRelease?.linux?.size }}</span>
                  </div>
                  <span class="dl-tag">Download .AppImage</span>
                </a>
              </div>

              <div class="cli-command-box">
                <div class="cli-label">
                  <span>Quick Terminal Install</span>
                  <button class="copy-small" @click="copyText('curl -fsSL https://megamind.ai/install.sh | bash', 'Curl command')">
                    Copy
                  </button>
                </div>
                <code>curl -fsSL https://megamind.ai/install.sh | bash</code>
              </div>
            </div>

            <!-- CLI / Python Tab -->
            <div v-if="activeTab === 'cli'" class="tab-content">
              <div class="cli-command-box">
                <div class="cli-label">
                  <span>Python SDK & CLI Tool</span>
                  <button class="copy-small" @click="copyText('pip install megamind-agent', 'pip command')">
                    Copy
                  </button>
                </div>
                <code>pip install megamind-agent</code>
              </div>

              <div class="cli-command-box">
                <div class="cli-label">
                  <span>Clone & Run Development Suite</span>
                  <button class="copy-small" @click="copyText('git clone https://github.com/shuvosinghpartho/megaMind.git && cd megaMind', 'git clone command')">
                    Copy
                  </button>
                </div>
                <code>git clone https://github.com/shuvosinghpartho/megaMind.git</code>
              </div>
            </div>
          </div>

          <!-- Footer Info -->
          <div class="modal-footer">
            <span class="footer-note">
              Open source under {{ siteConfig.license }} · Zero telemetry · Safe for offline enterprise workstations
            </span>
            <a :href="siteConfig.repoUrl" target="_blank" class="github-link">
              GitHub repository
            </a>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-backdrop { position: fixed; inset: 0; z-index: 9999; background: rgb(15 13 11 / 0.55); display: flex; align-items: center; justify-content: center; padding: 16px; }
.modal-dialog { width: 100%; max-width: 640px; max-height: 90vh; overflow-y: auto; padding: 24px; background: var(--color-paper-3); border: 1px solid var(--color-rule); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); }
.modal-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.header-badge { font: 400 var(--text-xs)/1 var(--font-mono); color: var(--color-muted); }
.close-btn { width: 32px; height: 32px; display: grid; place-items: center; background: transparent; border: 0; border-radius: var(--radius-sm); color: var(--color-muted); cursor: pointer; }
.close-btn:hover { background: var(--color-paper-2); color: var(--color-ink); }
.modal-intro { margin-bottom: 24px; }
.modal-title { font: 400 var(--text-2xl)/1.15 var(--font-serif); margin-bottom: 8px; }
.modal-desc { font-size: var(--text-sm); color: var(--color-muted); }
.recommended-card { background: var(--color-accent-soft); border-radius: var(--radius-card); padding: 20px; margin-bottom: 24px; }
.detected-pill { display: block; font-size: var(--text-xs); color: var(--color-muted); margin-bottom: 4px; }
.rec-title-row { margin-bottom: 16px; }
.rec-title { font-size: var(--text-title); }
.rec-sub { font-size: var(--text-xs); color: var(--color-muted); }
.rec-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.btn-primary-glow, .btn-secondary-glass { display: inline-flex; align-items: center; justify-content: center; height: 40px; padding: 0 16px; border-radius: var(--radius-pill); font: 500 var(--text-sm)/1 var(--font-display); cursor: pointer; text-decoration: none; }
.btn-primary-glow { background: var(--btn-bg); color: var(--btn-ink); }
.btn-secondary-glass { background: var(--color-paper-3); color: var(--color-ink); border: 1px solid var(--color-rule-2); }
.platform-tabs { display: flex; gap: 4px; overflow-x: auto; border-bottom: 1px solid var(--color-rule); padding-bottom: 8px; margin-bottom: 16px; }
.tab-btn { padding: 8px 12px; background: transparent; border: 0; border-radius: var(--radius-sm); color: var(--color-muted); font: 500 var(--text-sm)/1 var(--font-display); white-space: nowrap; cursor: pointer; }
.tab-btn.active { background: var(--color-paper-2); color: var(--color-ink); }
.dl-options-grid { display: grid; gap: 8px; margin-bottom: 16px; }
.dl-option-card { display: flex; align-items: center; flex-wrap: wrap; gap: 12px; padding: 12px 16px; border: 1px solid var(--color-rule); border-radius: var(--radius-pill); text-decoration: none; color: inherit; }
.dl-option-card:hover { background: var(--color-paper-2); }
.option-info { display: flex; flex-direction: column; flex: 1; }
.option-info strong { font-weight: 500; font-size: var(--text-sm); }
.option-info span { font-size: var(--text-xs); color: var(--color-muted); }
.dl-tag { font: 400 var(--text-xs)/1 var(--font-mono); color: var(--color-accent); }
.cli-command-box { background: var(--color-paper-2); border-radius: var(--radius-pill); padding: 12px 16px; margin-bottom: 8px; }
.cli-label { display: flex; justify-content: space-between; align-items: center; font-size: var(--text-xs); color: var(--color-muted); margin-bottom: 4px; }
.copy-small { padding: 2px 8px; background: transparent; border: 1px solid var(--color-rule-2); border-radius: 5px; color: var(--color-ink); font-size: var(--text-xs); cursor: pointer; }
.cli-command-box code { font-size: var(--text-xs); word-break: break-all; }
.modal-footer { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--color-rule); font-size: var(--text-xs); color: var(--color-muted); }
.github-link { color: var(--color-ink); font-weight: 500; }
.fade-enter-active, .fade-leave-active { transition: opacity var(--dur-normal) var(--ease-out); }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
