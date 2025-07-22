import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { useI18n } from 'vue-i18n'

import { ControlMode, type MainPlayNav, type MainPlayType } from '@/types'
import { localStorageKeys, fallbackXiaosSets, xiaosNumbersOrder } from '@/utils/constants'
import { useGameStore } from '@/stores'
import { useAvailablePlayIds } from '@/composables/useAvaliableIds'

const playNavTabs49: {
  title: string
  id: MainPlayNav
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
    id: 'DANMA',
    children: [
      { title: '全車', id: 'QUANCHE' },
      { title: '正碼', id: 'ZHENGMA' },
      { title: '特碼', id: 'TEMA' },
      { title: '球色', id: 'QIUSE' },
      { title: '台號', id: 'TAIHAO' },
      { title: '特尾三', id: 'TEWEI3' },

      // NOTE: Hide below 2 plays for demo purpose
      // { title: '過關', id: Math.random() },
      // { title: '七碼位數', id: Math.random() },

      // { title: '生肖雙面', id: 'SHENGXIAO_SHUANGMIAN' },
      // { title: '生肖特碼', id: 'SHENGXIAO_TEMA' },
    ],
  },
  {
    title: '連碼',
    id: 'LIANMA',
    children: [
      { title: '星碰', id: 'XINGPENG' },
      { title: '天地碰', id: 'TIANDIPENG' },
      { title: '多選不中 - 複選', id: 'DUOXUANBUZHONG_FUXUAN' },
      { title: '多選不中 - 多組', id: 'DUOXUANBUZHONG_DUOZU' },
      // { title: '多選中一 - 複選', id: 'DUOXUANZHONG_FUXUAN' },
      // { title: '多選中一 - 多組', id: 'DUOXUANZHONG_DUOZU' },
      // { title: '生肖連中/不中', id: 'SHENGXIAO_LIANZHONG_BUZHONG' },
    ],
  },
  {
    title: '多選',
    id: 'DUOXUAN',
    children: [
      { title: '多選不中 - 複選', id: 'DUOXUANBUZHONG_FUXUAN' },
      { title: '多選不中 - 多組', id: 'DUOXUANBUZHONG_DUOZU' },
      // { title: '多選中一 - 複選', id: 'DUOXUANZHONG_FUXUAN' },
      // { title: '多選中一 - 多組', id: 'DUOXUANZHONG_DUOZU' },
    ],
  },
  // {
  //   title: '生肖',
  //   id: 'SHENGXIAO',
  //   children: [
  //     { title: '生肖/雙面', id: 'SHENGXIAO_SHUANGMIAN' },
  //     { title: '生肖特碼', id: 'SHENGXIAO_TEMA' },
  //     { title: '生肖連中/不中', id: 'SHENGXIAO_LIANZHONG_BUZHONG' },
  //   ],
  // },
]

const playNavTabs39: {
  title: string
  id: MainPlayNav
  children: { title: string; id: MainPlayType }[]
}[] = [
  {
    title: '熱門',
    id: 'HOT',
    children: [
      { title: '全車', id: 'QUANCHE' },
      { title: '正碼', id: 'ZHENGMA' },
    ],
  },
  {
    title: '單碼',
    id: 'DANMA',
    children: [
      { title: '全車', id: 'QUANCHE' },
      { title: '正碼', id: 'ZHENGMA' },
      { title: '球色', id: 'QIUSE' },
      { title: '台號', id: 'TAIHAO' },
      { title: '特尾三', id: 'TEWEI3' },

      // NOTE: Hide below 2 plays for demo purpose
      // { title: '過關', id: Math.random() },
      // { title: '七碼位數', id: Math.random() },

      // { title: '生肖雙面', id: 'SHENGXIAO_SHUANGMIAN' },
      // { title: '生肖特碼', id: 'SHENGXIAO_TEMA' },
    ],
  },
  {
    title: '連碼',
    id: 'LIANMA',
    children: [
      { title: '星碰', id: 'XINGPENG' },
      { title: '天地碰', id: 'TIANDIPENG' },
      { title: '多選不中 - 複選', id: 'DUOXUANBUZHONG_FUXUAN' },
      { title: '多選不中 - 多組', id: 'DUOXUANBUZHONG_DUOZU' },
      // { title: '多選中一 - 複選', id: 'DUOXUANZHONG_FUXUAN' },
      // { title: '多選中一 - 多組', id: 'DUOXUANZHONG_DUOZU' },
      // { title: '生肖連中/不中', id: 'SHENGXIAO_LIANZHONG_BUZHONG' },
    ],
  },
  {
    title: '多選',
    id: 'DUOXUAN',
    children: [
      { title: '多選不中 - 複選', id: 'DUOXUANBUZHONG_FUXUAN' },
      { title: '多選不中 - 多組', id: 'DUOXUANBUZHONG_DUOZU' },
      // { title: '多選中一 - 複選', id: 'DUOXUANZHONG_FUXUAN' },
      // { title: '多選中一 - 多組', id: 'DUOXUANZHONG_DUOZU' },
    ],
  },
  // {
  //   title: '生肖',
  //   id: 'SHENGXIAO',
  //   children: [
  //     { title: '生肖/雙面', id: 'SHENGXIAO_SHUANGMIAN' },
  //     { title: '生肖特碼', id: 'SHENGXIAO_TEMA' },
  //     { title: '生肖連中/不中', id: 'SHENGXIAO_LIANZHONG_BUZHONG' },
  //   ],
  // },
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
  'DUOXUANBUZHONG_FUXUAN',
  'DUOXUANBUZHONG_DUOZU',
  'DUOXUANZHONG_FUXUAN',
  'DUOXUANZHONG_DUOZU',
]

enum DesignTheme {
  modern = 'modern',
  legacy = 'legacy',
}

export const useAppStore = defineStore('app', () => {
  const gameStore = useGameStore()

  const currentGameTab = ref<MainPlayNav>('HOT')

  const uiTheme = ref<DesignTheme>(
    (localStorage.getItem(localStorageKeys.userSettingsTheme) as DesignTheme) || DesignTheme.modern,
  )

  const { t, locale } = useI18n()
  const { checkAvailablePlay } = useAvailablePlayIds({ controlMode: ControlMode.odds })

  const playNavTabs = computed(() => {
    return gameStore.isCurrentGameWith39NumbersCount ? playNavTabs39 : playNavTabs49
  })

  const playNavList = computed(() => {
    const tab = playNavTabs.value.find((tab) => tab.id === currentGameTab.value)

    return tab?.children.filter((child) => checkAvailablePlay(child.id)) ?? []
  })

  const validPlayIds = computed(
    () => new Set(playNavTabs.value.flatMap((tab) => tab.children.map((child) => child.id))),
  )

  const mobilePlayNavList = computed(() => {
    return mobileDefaultPlays
      .filter((id) => checkAvailablePlay(id))
      .map((id) => ({
        id,
        title: t(`play.${id}`),
      }))
  })

  const orderedXiaosSets = computed(() => {
    if (!gameStore.currentXiaosOrder?.length) {
      return fallbackXiaosSets
    }

    const orderedXiaosSets: Record<string, Set<number>> = {}
    gameStore.currentXiaosOrder.forEach((zodiac, index) => {
      orderedXiaosSets[zodiac] = xiaosNumbersOrder[index]
    })

    return orderedXiaosSets
  })

  const getZodiacByNumber = (number: string): string | undefined => {
    for (const [zodiac, numbers] of Object.entries(orderedXiaosSets.value)) {
      if (numbers.has(parseInt(number))) {
        return zodiac
      }
    }
    return ''
  }

  const getDefaultPlayId = () => {
    return playNavTabs.value[0].children[0].id
  }

  const isValidPlayId = (playId: any): playId is MainPlayType => {
    return validPlayIds.value.has(playId)
  }

  const getMatchedNavId = (playId: MainPlayType) => {
    return playNavTabs.value.find((tab) => tab.children.find((child) => child.id === playId))?.id
  }

  const setCurrentGameTab = (value: MainPlayNav) => {
    currentGameTab.value = value
  }

  const updateLocale = (newLocale: string) => {
    locale.value = newLocale
  }

  const toggleUiTheme = () => {
    uiTheme.value = uiTheme.value === DesignTheme.modern ? DesignTheme.legacy : DesignTheme.modern
    localStorage.setItem(localStorageKeys.userSettingsTheme, uiTheme.value)
  }

  return {
    currentGameTab,
    uiTheme,
    playNavTabs,
    playNavList,
    mobilePlayNavList,
    orderedXiaosSets,
    getZodiacByNumber,
    getDefaultPlayId,
    isValidPlayId,
    getMatchedNavId,
    setCurrentGameTab,
    updateLocale,
    toggleUiTheme,
  }
})
