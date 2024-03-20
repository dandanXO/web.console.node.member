import { http } from '@/helpers/http'
import type { BaseResponse } from '@/types'

interface SiteSettingsResponseMsg {
  site: {
    id: string
    name: number
    data: {
      timezone: string
    }
    status: number
  }
}

type SiteSettingsResponse = BaseResponse<SiteSettingsResponseMsg>

export const fetchSiteSettings = async () => {
  return (await http.get<SiteSettingsResponse>('/api/v1/site')).data
}
