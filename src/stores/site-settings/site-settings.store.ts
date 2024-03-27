// user - settings
import { reactive } from 'vue'
import { defineStore } from 'pinia'

import { getSiteSettings } from '@/api'

interface SiteSettings {
  id?: string
  name?: number
  timezone?: string
  status?: number
}

export const useSiteSettingsStore = defineStore('site-settings', () => {
  const siteSettings = reactive<SiteSettings>({})

  const initSiteSettings = async () => {
    const { msg } = await getSiteSettings()
    const { site } = msg
    siteSettings.id = site?.id
    siteSettings.name = site?.name
    siteSettings.timezone = site?.data.timezone
    siteSettings.status = site?.status
  }

  return { siteSettings, initSiteSettings }
})
