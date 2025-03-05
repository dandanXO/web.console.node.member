import { createI18n } from 'vue-i18n'

import { messages, locales } from '@/assets/languages'

export const i18n = createI18n({
  legacy: false, // Set to false to enable composition api
  locale: locales['zh-TW'],
  fallbackLocale: locales['zh-TW'],
  globalInjection: true,
  messages: messages,
})
