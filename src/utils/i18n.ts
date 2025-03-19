import { createI18n } from 'vue-i18n'

import { messages, locales } from '@/assets/languages'

export const i18n = createI18n({
  legacy: false, // Set to false to enable composition api
  locale: locales['zh-TW'],
  fallbackLocale: locales['zh-TW'],
  globalInjection: true,
  messages: messages,
})

/**
 * 僅使用 i18n 的類型，不做翻譯
 *
 * VSCode 加上以下設定獲得即時翻譯
 *
 * "i18n-ally.regex.usageMatchAppend": ["tKey\\(\\s*[\"'`]({key})[\"'`]\\s*\\)"]
 */
export const tKey: typeof i18n.global.t = (key: string) => key
