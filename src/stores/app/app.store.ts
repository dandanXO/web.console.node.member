import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { MainPlayType } from '@/types'

export const useAppStore = defineStore('app', () => {
  /** TODO: 根據設定顯示不同的遊戲 */
  const PLAY_NAV_LIST = ref<Array<{ id: MainPlayType; title: string }>>([
    {
      id: 'QUANCHE',
      title: '全車',
    },
    {
      id: 'TEMA',
      title: '特碼',
    },
    {
      id: 'ZHENGMA',
      title: '正碼',
    },
    {
      id: 'XINGPENG',
      title: '二三四五星',
    },
    {
      id: 'BALLCOLOR',
      title: '球色',
    },
    {
      id: 'TAIHAO',
      title: '台號',
    },
    {
      id: 'TIANPENG',
      title: '天地碰',
    },
    {
      id: 'TEWEI3',
      title: '特尾三',
    },
    {
      id: 'BUZHONG',
      title: '多選不中',
    },
    // TODO: 多選中一
  ])

  /** 取得預設遊戲: 現為第一個玩法 */
  const getDefaultPlayId = () => {
    return PLAY_NAV_LIST.value[0].id
  }

  return {
    PLAY_NAV_LIST,
    getDefaultPlayId,
  }
})
