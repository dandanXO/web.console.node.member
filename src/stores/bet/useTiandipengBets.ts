import { computed, ref, watch } from 'vue'
import BigNumber from 'bignumber.js'

import type { TiandipengBetCountType } from '@/types'
import { useGameStore } from '@/stores/game/game.store'
import { useTiandipengPlayStore } from '@/stores/play/tiandipeng/tiandipend-play.store'
import { getLianpengCount, getTiandiZhupengCount, getZhupengCount } from '@/utils/peng'

export const useTiandipengBets = () => {
  const gameStore = useGameStore()
  const tiandipengPlayStore = useTiandipengPlayStore()

  const tiandipengBetsMap = ref(new Map<TiandipengBetCountType, number>())

  const activeTiandipengBetCounts = computed<Partial<Record<TiandipengBetCountType, number>>>(
    () => {
      const pillarNumberCounts = Object.values(gameStore.pillarNumbersMap ?? {}).map(
        (nums) => nums.length,
      )

      if (tiandipengPlayStore.isTianLianpeng) {
        return {
          TIANDIPENG2: getZhupengCount(pillarNumberCounts, 2),
          TIANDIPENG3:
            pillarNumberCounts.length === 2
              ? pillarNumberCounts[0] * getLianpengCount(pillarNumberCounts[1], 2)
              : 0,
        }
      }

      if (tiandipengPlayStore.isTianZhupeng) {
        return {
          TIANDIPENG3: getTiandiZhupengCount(pillarNumberCounts),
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
