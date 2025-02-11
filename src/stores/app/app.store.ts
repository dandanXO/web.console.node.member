import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { MainPlayType } from '@/types'
import { useI18n } from 'vue-i18n'

export const useAppStore = defineStore('app', () => {
  const { t } = useI18n()

  const defaultPlays: MainPlayType[] = [
    'QUANCHE',
    'ZHENGMA',
    'TEMA',
    'XINGPENG',
    'QIUSE',
    'TAIHAO',
    'TIANDIPENG',
    'TEWEI3',
    'BUZHONG',
    // TODO: 多選不中
  ]

  /** TODO: 根據設定顯示不同的遊戲 */
  const playNavList = ref<Array<{ id: MainPlayType; title: string }>>(
    defaultPlays.map((id) => ({ id, title: t(`play.${id}`) })),
  )

  /** 取得預設遊戲: 現為第一個玩法 */
  const getDefaultPlayId = () => {
    return playNavList.value[0].id
  }

  return {
    playNavList,
    getDefaultPlayId,
  }
})
