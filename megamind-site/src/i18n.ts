/**
 * English and Bangla for the whole site.
 * `t('English', 'বাংলা')` picks one in a template or script. Content data uses `{ en, bn }` and `tr()`.
 * A string with no Bangla yet falls back to English, so numbers and model names never need a pair.
 */
import { ref, watch } from 'vue'

export type Lang = 'en' | 'bn'
export type Tx = string | { en: string; bn?: string }

const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('lang') : null
const guess = typeof navigator !== 'undefined' && /^bn/i.test(navigator.language) ? 'bn' : 'en'
export const lang = ref<Lang>(saved === 'bn' || saved === 'en' ? saved : guess)

export const t = (en: string, bn?: string) => (lang.value === 'bn' && bn ? bn : en)
export const tr = (x: Tx) => (typeof x === 'string' ? x : lang.value === 'bn' ? (x.bn ?? x.en) : x.en)
export const toggleLang = () => (lang.value = lang.value === 'bn' ? 'en' : 'bn')

/** Bangla digits for numbers shown in running text. */
const digits = '০১২৩৪৫৬৭৮৯'
export const num = (n: number | string) => (lang.value === 'bn' ? String(n).replace(/\d/g, (d) => digits[+d]!) : String(n))

export function initLang() {
  const apply = () => {
    document.documentElement.lang = lang.value
    localStorage.setItem('lang', lang.value)
  }
  apply()
  watch(lang, apply)
}
