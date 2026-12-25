<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { Github, Mail } from 'lucide-vue-next'
import Sapling from './Sapling.vue'
import { siteConfig } from '@/config/site.config'
import { useToastStore } from '@/stores/toast'
import { t } from '@/i18n'

const toast = useToastStore()

const form = reactive({ name: '', email: '', company: '', size: '1–10', interest: 'Following the research', message: '' })
// The form only appears once there is somewhere real to send it.
const hasForm = Boolean(siteConfig.contactEmail || siteConfig.waitlistEndpoint)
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
      <div class="panel" :class="{ solo: !hasForm }">
        <div v-reveal class="pitch">
          <h2 v-html="t('Want it <em>for your team?</em>', 'আপনার <em>টিমের জন্য চান?</em>')" />
          <p>{{ t('Follow the project or ask us anything.', 'প্রজেক্ট ফলো করুন বা যেকোনো প্রশ্ন করুন।') }}</p>
          <div class="pitch-actions">
            <a class="btn btn--primary btn--lg" :href="siteConfig.repoUrl" target="_blank" rel="noopener noreferrer"><Github :size="16" />{{ t('Follow on GitHub', 'GitHub-এ ফলো করুন') }}</a>
            <a class="btn btn--lg" :href="`${siteConfig.repoUrl}/issues`" target="_blank" rel="noopener noreferrer">{{ t('Ask a question', 'প্রশ্ন করুন') }}</a>
          </div>
          <a v-if="siteConfig.contactEmail" class="mail" :href="`mailto:${siteConfig.contactEmail}`"><Mail :size="14" /> {{ siteConfig.contactEmail }}</a>
          <Sapling />
        </div>

        <form v-if="hasForm" v-reveal="150" class="form glass" @submit.prevent="submit" novalidate>
          <template v-if="!sent">
            <div class="row2">
              <label>{{ t('Full name', 'পুরো নাম') }}<input id="contact-name" v-model.trim="form.name" required autocomplete="name" placeholder="Ada Lovelace" :aria-invalid="tried && !!errors.name" />
                <span v-if="tried && errors.name" class="err">{{ errors.name }}</span></label>
              <label>{{ t('Email', 'ইমেইল') }}<input id="contact-email" v-model.trim="form.email" required type="email" autocomplete="email" placeholder="ada@example.com" :aria-invalid="tried && !!errors.email" />
                <span v-if="tried && errors.email" class="err">{{ errors.email }}</span></label>
            </div>
            <div class="row2">
              <label>{{ t('Company', 'কোম্পানি') }}<input v-model.trim="form.company" autocomplete="organization" placeholder="Analytical Engines Inc." /></label>
              <label>{{ t('Team size', 'টিমের আকার') }}
                <select v-model="form.size"><option>1–10</option><option>11–50</option><option>51–250</option><option>250+</option></select>
              </label>
            </div>
            <label>{{ t('I’m interested in', 'আমি আগ্রহী') }}
              <select v-model="form.interest"><option>Following the research</option><option>Collaboration</option><option>Trying the perception module</option><option>Something else</option></select>
            </label>
            <label>{{ t('Message', 'বার্তা') }}
              <textarea v-model.trim="form.message" rows="3" placeholder="e.g. Weekly reporting across three legacy desktop tools"></textarea>
            </label>
            <button class="btn btn--primary btn--lg submit" :disabled="busy" type="submit">
              {{ busy ? t('Sending…', 'পাঠানো হচ্ছে…') : t('Send message', 'বার্তা পাঠান') }}
            </button>
            <small>{{ t('We only use your details to reply', 'আপনার তথ্য শুধু উত্তর দিতে ব্যবহার করা হয়') }}</small>
          </template>
          <div v-else class="done">
            <h3>{{ siteConfig.waitlistEndpoint ? 'Request sent' : 'Finish in your mail app' }}</h3>
            <p>{{ siteConfig.waitlistEndpoint ? 'We’ll reply to your email' : 'We opened a draft with your details. Press send to reach us.' }}</p>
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
.panel.solo { grid-template-columns: minmax(0, 1fr); justify-items: center; text-align: center; }
.solo .pitch { display: grid; justify-items: center; }
.solo .pitch-actions { justify-content: center; }
.mail { display: inline-flex; align-items: center; gap: 6px; margin-top: 16px; color: var(--color-ink); font-size: var(--text-sm); font-weight: 500; text-underline-offset: 3px; }
.form { display: grid; gap: 16px; padding: 32px; border-radius: 28px; }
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
