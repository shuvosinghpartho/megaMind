<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Download } from 'lucide-vue-next'
import Sapling from './Sapling.vue'
import { siteConfig } from '@/config/site.config'
import { useToastStore } from '@/stores/toast'
import { useDownloadModalStore } from '@/stores/downloadModal'

const toast = useToastStore()
const download = useDownloadModalStore()

const form = reactive({ name: '', email: '', company: '', size: '1–10', interest: 'Team early access', message: '' })
const busy = ref(false)
const sent = ref(false)
const tried = ref(false)
const errors = computed(() => ({
  name: form.name ? '' : 'Enter your name',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'Enter an email like name@company.com',
}))

async function submit() {
  tried.value = true
  const invalid = errors.value.name ? 'name' : errors.value.email ? 'email' : ''
  if (invalid) {
    document.getElementById(`contact-${invalid}`)?.focus()
    return
  }
  busy.value = true
  try {
    if (siteConfig.waitlistEndpoint) {
      const res = await fetch(siteConfig.waitlistEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error(String(res.status))
      sent.value = true
      toast.show('Request sent', 'success')
    } else {
      // No backend configured yet: hand off to the visitor's mail client.
      const body = `Name: ${form.name}\nCompany: ${form.company}\nTeam size: ${form.size}\nInterest: ${form.interest}\n\n${form.message}`
      window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent('MEGAMIND — ' + form.interest)}&body=${encodeURIComponent(body)}`
      sent.value = true
    }
  } catch {
    toast.show('Could not send. Please email us directly.', 'error')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <section id="contact" class="section">
    <div class="wrap">
      <div class="panel">
        <div v-reveal class="pitch">
          <h2>Teach it your first task</h2>
          <p>Download the free app, or tell us about your team to ask for early access</p>
          <div class="pitch-actions">
            <button class="btn btn--primary btn--lg" @click="download.openModal()"><Download :size="16" :stroke-width="1.5" /> Download free</button>
            <a class="mail" :href="`mailto:${siteConfig.contactEmail}`">{{ siteConfig.contactEmail }}</a>
          </div>
          <Sapling />
        </div>

        <form v-reveal="150" class="form" @submit.prevent="submit" novalidate>
          <template v-if="!sent">
            <div class="row2">
              <label>Full name<input id="contact-name" v-model.trim="form.name" required autocomplete="name" placeholder="Ada Lovelace" :aria-invalid="tried && !!errors.name" />
                <span v-if="tried && errors.name" class="err">{{ errors.name }}</span></label>
              <label>Work email<input id="contact-email" v-model.trim="form.email" required type="email" autocomplete="email" placeholder="ada@company.com" :aria-invalid="tried && !!errors.email" />
                <span v-if="tried && errors.email" class="err">{{ errors.email }}</span></label>
            </div>
            <div class="row2">
              <label>Company<input v-model.trim="form.company" autocomplete="organization" placeholder="Analytical Engines Inc." /></label>
              <label>Team size
                <select v-model="form.size"><option>1–10</option><option>11–50</option><option>51–250</option><option>250+</option></select>
              </label>
            </div>
            <label>I’m interested in
              <select v-model="form.interest"><option>Team early access</option><option>Enterprise / on-prem</option><option>Partnership</option><option>Something else</option></select>
            </label>
            <label>What would you like to automate?
              <textarea v-model.trim="form.message" rows="3" placeholder="e.g. Weekly reporting across three legacy desktop tools"></textarea>
            </label>
            <button class="btn btn--primary btn--lg submit" :disabled="busy" type="submit">
              {{ busy ? 'Sending…' : 'Request access' }}
            </button>
            <small>We only use your details to reply</small>
          </template>
          <div v-else class="done">
            <h3>{{ siteConfig.waitlistEndpoint ? 'Request sent' : 'Finish in your mail app' }}</h3>
            <p>{{ siteConfig.waitlistEndpoint ? 'We’ll reply to your work email' : 'We opened a draft with your details. Press send to reach us.' }}</p>
            <button type="button" class="btn btn--secondary" @click="sent = false">Send another</button>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.panel { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px; align-items: start; }
.pitch p { margin: 16px 0 24px; color: var(--color-muted); font-size: var(--text-lead); max-width: 40ch; }
.pitch-actions { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.mail { color: var(--color-ink); font-size: var(--text-sm); font-weight: 500; text-underline-offset: 3px; }
.form { display: grid; gap: 16px; padding: 32px; border-radius: var(--radius-lg); background: var(--color-paper-3); border: 1px solid var(--color-rule); box-shadow: var(--shadow-md); }
.row2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
label { display: grid; gap: 8px; font-weight: 500; font-size: var(--text-xs); color: var(--color-ink-2); }
input, select, textarea {
  width: 100%; padding: 12px; border-radius: var(--radius-pill); border: 1px solid var(--color-rule-2);
  background: var(--color-paper); color: var(--color-ink); font: 400 var(--text-sm)/1.4 var(--font-body); resize: vertical;
}
input::placeholder, textarea::placeholder { color: var(--color-muted); opacity: 0.8; }
input:focus, select:focus, textarea:focus { outline: 2px solid var(--color-focus); outline-offset: 0; border-color: transparent; }
.submit { width: 100%; }
.submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
input[aria-invalid="true"] { border-color: var(--color-bad); }
.err { color: var(--color-bad); font-weight: 400; }
label { align-content: start; }
small { color: var(--color-muted); text-align: center; font-size: 0.75rem; }
.done { display: grid; gap: 12px; justify-items: start; }
.done p { color: var(--color-muted); }
@media (max-width: 900px) { .panel { grid-template-columns: minmax(0, 1fr); gap: 32px; } }
@media (max-width: 520px) { .row2 { grid-template-columns: minmax(0, 1fr); } .form { padding: 20px; } }
</style>
