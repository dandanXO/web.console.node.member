import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useI18n } from 'vue-i18n'

import type { MainPlayType } from '@/types'

const playNavTabs: {
  title: string
  id: string
  children: { title: string; id: MainPlayType }[]
}[] = [
  {
    title: '熱門',
    id: 'HOT',
    children: [
      { title: '全車', id: 'QUANCHE' },
      { title: '正碼', id: 'ZHENGMA' },
      { title: '特碼', id: 'TEMA' },
    ],
  },
  {
    title: '單碼',
    id: 'SINGLE',
    children: [
      { title: '全車', id: 'QUANCHE' },
      { title: '正碼', id: 'ZHENGMA' },
      { title: '特碼', id: 'TEMA' },
      { title: '球色', id: 'QIUSE' },
      { title: '台號', id: 'TAIHAO' },
      { title: '特尾三', id: 'TEWEI3' },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '過關', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '七碼位數', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '生肖雙面', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '生肖特碼', id: Math.random() },
    ],
  },
  {
    title: '連碼',
    id: 'LIANMA',
    children: [
      { title: '星碰', id: 'XINGPENG' },
      { title: '天地碰', id: 'TIANDIPENG' },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '多選不中', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '多選中一', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '生肖連', id: Math.random() },
    ],
  },
  {
    title: '多選',
    id: 'DUOXUAN',
    children: [
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '多選不中', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '多選中一', id: Math.random() },
    ],
  },
  {
    title: '生肖',
    id: 'SHENGXIAO',
    children: [
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '生肖雙面', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '生肖特碼', id: Math.random() },
      // @ts-expect-error TODO: 之後串接 API 這邊就不會 hardcode
      { title: '生肖連中/不中', id: Math.random() },
    ],
  },
]

// Mobile 支援的玩法
const mobileDefaultPlays: MainPlayType[] = [
  'QUANCHE',
  'ZHENGMA',
  'TEMA',
  'XINGPENG',
  'QIUSE',
  'TAIHAO',
  'TIANDIPENG',
  'TEWEI3',
  'BUZHONG',
]

export const useAppStore = defineStore('app', () => {
  const { t } = useI18n()

  const currentGameTab = ref('HOT')

  const playNavList = computed(() => {
    const tab = playNavTabs.find((tab) => tab.id === currentGameTab.value)
    return tab?.children ?? []
  })

  // TODO: 之後需要串接 API 這邊就不會 hardcode, 要隨著玩法開關訊號動態 compute list
  const mobilePlayNavList = computed(() => {
    return mobileDefaultPlays.map((id) => ({
      id,
      title: t(`play.${id}`),
    }))
  })

  const getDefaultPlayId = () => {
    return playNavTabs[0].children[0].id
  }

  const setCurrentGameTab = (value: string) => {
    currentGameTab.value = value
  }

  return {
    currentGameTab,
    setCurrentGameTab,
    playNavTabs,
    playNavList,
    mobilePlayNavList,
    getDefaultPlayId,
  }
})
