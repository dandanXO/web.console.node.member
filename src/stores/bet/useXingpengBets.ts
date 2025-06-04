import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'
import type { XingpengBetCountType } from '@/types'
import {
  getLianpengCount,
  getShuangLianpengCount,
  getShuangxingLianzhupengCount,
  getZhupengCount,
} from '@/utils/peng'
import { useGameStore } from '../game/game.store'
import { useXingpengPlayStore } from '../play/xingpeng/xingpeng-play.store'

export const useXingpengBets = () => {
  const gameStore = useGameStore()
  const xingpengPlayStore = useXingpengPlayStore()

  const xingpengBetsMap = ref(new Map<XingpengBetCountType, number>())

  const activeXingpengBetCounts = computed<Partial<Record<XingpengBetCountType, number>>>(() => {
    if (xingpengPlayStore.isLianpeng)
      return {
        XINGPENG2: getLianpengCount(xingpengPlayStore.selectedNumbersSet.size, 2),
        XINGPENG3: getLianpengCount(xingpengPlayStore.selectedNumbersSet.size, 3),
        XINGPENG4: getLianpengCount(xingpengPlayStore.selectedNumbersSet.size, 4),
        XINGPENG5: getLianpengCount(xingpengPlayStore.selectedNumbersSet.size, 5),
      }

    if (xingpengPlayStore.isZhupeng) {
      const pillarNumberCounts = Object.values(gameStore.pillarNumbersMap).map(
        (nums) => nums.length,
      )

      return {
        XINGPENG2: getZhupengCount(pillarNumberCounts, 2),
        XINGPENG3: getZhupengCount(pillarNumberCounts, 3),
        XINGPENG4: getZhupengCount(pillarNumberCounts, 4),
        XINGPENG5: getZhupengCount(pillarNumberCounts, 5),
      }
    }

    if (xingpengPlayStore.isShuangxingLianzhupeng) {
      const lianCount = gameStore.getPillarNumbers(0).length
      const zhuCount = gameStore.getPillarNumbers(1).length
      const invalid = !lianCount || !zhuCount
      return {
        XINGPENG3: invalid ? 0 : getShuangxingLianzhupengCount(lianCount, zhuCount),
      }
    }

    if (xingpengPlayStore.isShuanglianpeng) {
      const firstPillarCount = gameStore.getPillarNumbers(0).length
      const secondPillarCount = gameStore.getPillarNumbers(1).length
      const invalid = !firstPillarCount || !secondPillarCount
      return {
        XINGPENG4: invalid ? 0 : getShuangLianpengCount(firstPillarCount, secondPillarCount),
      }
    }

    return {}
  })

  const updateXingpengBetsMap = ({
    play,
    amount,
  }: {
    play: XingpengBetCountType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    xingpengBetsMap.value.set(play, amount)
  }

  const incrementXingpengBetsMap = ({
    play,
    incrementAmount,
  }: {
    play: XingpengBetCountType
    incrementAmount: number
  }) => {
    const currentAmount = xingpengBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    xingpengBetsMap.value.set(play, newAmount)
  }

  const clearXingpengBetsMap = () => {
    xingpengBetsMap.value.clear()
  }

  return {
    xingpengBetsMap,
    activeXingpengBetCounts,
    updateXingpengBetsMap,
    incrementXingpengBetsMap,
    clearXingpengBetsMap,
  }
}
