import { ref } from 'vue'
import type { XingpengBetCountType } from '@/types'
import BigNumber from 'bignumber.js'

export const useXingpengBets = () => {
  const xingpengBetsMap = ref(new Map<XingpengBetCountType, number>())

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

  const resetXingpengBetsMap = () => {
    xingpengBetsMap.value.clear()
  }

  return {
    xingpengBetsMap,
    updateXingpengBetsMap,
    incrementXingpengBetsMap,
    resetXingpengBetsMap,
  }
}
