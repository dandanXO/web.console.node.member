import { ref, computed } from 'vue'
import BigNumber from 'bignumber.js'

import { useAuthStore } from '@/stores'

/**
 * 單碼玩法下注狀態相關邏輯: 全/特/正一般玩法、球色、台號、特尾三
 */
export const useDanmaBets = () => {
  const authStore = useAuthStore()

  const oddsModeDanmaBetsMap = ref(new Map<string, number>())
  const costModeDanmaBetsMap = ref(new Map<string, number>()) // TODO: 如果未來成本盤的下注模式跟賠率盤相同，則不需要分為兩個 betsMap, 獨立為一個即可

  const danmaBetsMap = computed(() =>
    authStore.isOddsMode ? oddsModeDanmaBetsMap.value : costModeDanmaBetsMap.value,
  )

  const totalDanmaBetsUnits = computed(() =>
    Array.from(danmaBetsMap.value.values())
      .reduce((total, units) => new BigNumber(total).plus(units || 0), BigNumber(0))
      .toString(),
  )

  const updateDanmaBetsMap = (key: string, units: number) => {
    danmaBetsMap.value.set(key, units)
  }

  const clearDanmaBetsMap = () => {
    danmaBetsMap.value.clear()
  }

  return {
    danmaBetsMap,
    totalDanmaBetsUnits,
    updateDanmaBetsMap,
    clearDanmaBetsMap,
  }
}
