import { computed, ref, watch } from 'vue'
import BigNumber from 'bignumber.js'

import type { TiandipengBetCountType } from '@/types'
import { useTiandipengPlayStore } from '@/stores/play/tiandipeng/tiandipeng-play.store'
import {
  getTiandipeng2LianpengCount,
  getTiandipeng3LianpengCount,
  getTiandipeng3ZhupengCount,
} from '@/utils/peng'

export const useTiandipengBets = () => {
  const tiandipengPlayStore = useTiandipengPlayStore()

  const tiandipengBetsMap = ref(new Map<TiandipengBetCountType, number>())

  const activeTiandipengBetCounts = computed<Partial<Record<TiandipengBetCountType, number>>>(
    () => {
      if (tiandipengPlayStore.isTianLianpeng) {
        return {
          TIANDIPENG2: getTiandipeng2LianpengCount(
            tiandipengPlayStore.specialPillarNumbers.map(String),
            tiandipengPlayStore.selectedGeneralPillarNumbers,
          ),
          TIANDIPENG3: getTiandipeng3LianpengCount(
            tiandipengPlayStore.specialPillarNumbers.map(String),
            tiandipengPlayStore.selectedGeneralPillarNumbers,
          ),
        }
      }

      if (tiandipengPlayStore.isTianZhupeng) {
        return {
          TIANDIPENG3: getTiandipeng3ZhupengCount(tiandipengPlayStore.pillarNumbersSets),
        }
      }

      return {}
    },
  )

  const updateTiandipengBetsMap = ({
    play,
    amount,
  }: {
    play: TiandipengBetCountType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    tiandipengBetsMap.value.set(play, amount)
  }

  const incrementTiandipengBetsMap = ({
    play,
    incrementAmount,
  }: {
    play: TiandipengBetCountType
    incrementAmount: number
  }) => {
    const currentAmount = tiandipengBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    tiandipengBetsMap.value.set(play, newAmount)
  }

  const clearTiandipengBetsMap = () => {
    tiandipengBetsMap.value.clear()
  }

  watch(activeTiandipengBetCounts, (counts) => {
    const plays = Object.keys(counts) as TiandipengBetCountType[]
    for (const play of plays) {
      !counts[play] && tiandipengBetsMap.value.delete(play)
    }
  })

  return {
    tiandipengBetsMap,
    activeTiandipengBetCounts,
    updateTiandipengBetsMap,
    incrementTiandipengBetsMap,
    clearTiandipengBetsMap,
  }
}
