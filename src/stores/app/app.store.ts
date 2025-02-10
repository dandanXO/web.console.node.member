import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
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
      { title: '過關', id: 'GUOGUAN' },
      { title: '七碼位數', id: 'QUANCHE' },
      { title: '生肖雙面', id: 'QUANCHE' },
      { title: '生肖特碼', id: 'QUANCHE' },
    ],
  },
  {
    title: '連碼',
    id: 'LIANMA',
    children: [
      { title: '星碰', id: 'XINGPENG' },
      { title: '天地碰', id: 'TIANDIPENG' },
      { title: '多選不中', id: 'QUANCHE' },
      { title: '多選中一', id: 'QUANCHE' },
      { title: '生肖連', id: 'QUANCHE' },
    ],
  },
  {
    title: '多選',
    id: 'DUOXUAN',
    children: [
      { title: '多選不中', id: 'QUANCHE' },
      { title: '多選中一', id: 'QUANCHE' },
    ],
  },
  {
    title: '生肖',
    id: 'SHENGXIAO',
    children: [
      { title: '生肖雙面', id: 'QUANCHE' },
      { title: '生肖特碼', id: 'QUANCHE' },
      { title: '生肖連中/不中', id: 'QUANCHE' },
    ],
  },
]

export const useAppStore = defineStore('app', () => {
  const currentGameTab = ref('HOT')

  const playNavList = computed(
    () => playNavTabs.find((tab) => tab.id === currentGameTab.value)?.children!,
  )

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
    getDefaultPlayId,
  }
})
