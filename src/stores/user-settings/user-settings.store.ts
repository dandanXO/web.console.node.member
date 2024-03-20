import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useI18n } from 'vue-i18n'

import { localStorageKeys } from '@/utils/constants'

// Let user switch between modern UI design or old UI design
enum DesignTheme {
  modern = 'modern',
  old = 'old',
}

export const useUserSettingsStore = defineStore('user-settings', () => {
  const designTheme = ref<DesignTheme>(
    (localStorage.getItem(localStorageKeys.userSettingsTheme) as DesignTheme) || DesignTheme.modern,
  )
  const { locale } = useI18n()

  const toggleDesignTheme = () => {
    designTheme.value =
      designTheme.value === DesignTheme.modern ? DesignTheme.old : DesignTheme.modern
    localStorage.setItem(localStorageKeys.userSettingsTheme, designTheme.value)
  }

  const switchLocale = (newLocale: string) => {
    locale.value = newLocale
  }

  return { designTheme, locale, toggleDesignTheme, switchLocale }
})
