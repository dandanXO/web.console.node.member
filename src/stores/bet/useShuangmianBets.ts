import { ref, computed } from 'vue'
import BigNumber from 'bignumber.js'

import { type ShuangmianSymbol } from '@/types'
import { useAuthStore } from '@/stores'

/**
 * 雙面玩法下注狀態相關邏輯: 全/特/正雙面玩法
 */
export const useShuangmianBets = () => {
  const authStore = useAuthStore()

  const oddsShuangmianBetsMap = ref(new Map<ShuangmianSymbol, number>())
  const costShuangmianBetsMap = ref(new Map<ShuangmianSymbol, number>()) // TODO: 如果未來成本盤的下注模式跟賠率盤相同，則不需要分為兩個 betsMap, 獨立為一個即可

  const shuangmianBetsMap = computed(() =>
    authStore.isOddsMode ? oddsShuangmianBetsMap.value : costShuangmianBetsMap.value,
  )

  const totalShuangmianBetsUnits = computed(() =>
    Array.from(shuangmianBetsMap.value.values())
      .reduce((total, units) => new BigNumber(total).plus(units || 0), BigNumber(0))
      .toString(),
  )

  const updateShuangmianBetsMap = (key: ShuangmianSymbol, units: number) => {
    shuangmianBetsMap.value.set(key, units)
  }

  const clearShuangmianBetsMap = () => {
    shuangmianBetsMap.value.clear()
  }

  return {
    shuangmianBetsMap,
    totalShuangmianBetsUnits,
    updateShuangmianBetsMap,
    clearShuangmianBetsMap,
  }
}
