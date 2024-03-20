import { ref } from 'vue'
import { defineStore } from 'pinia'

import { localStorageKeys } from '@/utils/constants'

// Let user switch between modern UI design or old UI design
enum DesignTheme {
  modern = 'modern',
  old = 'old',
}

export const useUserSettingsStore = defineStore('settings', () => {
  const designTheme = ref<DesignTheme>(
    (localStorage.getItem(localStorageKeys.userSettingsTheme) as DesignTheme) || DesignTheme.modern,
  )
  const lang = ref('cn')

  const toggleDesignTheme = () => {
    designTheme.value =
      designTheme.value === DesignTheme.modern ? DesignTheme.old : DesignTheme.modern
    localStorage.setItem(localStorageKeys.userSettingsTheme, designTheme.value)
  }

  return { designTheme, lang, toggleDesignTheme }
})
