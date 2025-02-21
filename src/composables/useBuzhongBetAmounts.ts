import { ref } from 'vue'
import type { BuzhongSubPlayType } from '@/types'
import BigNumber from 'bignumber.js'

export const useBuzhongBetAmounts = () => {
  const buzhongAmountBetsMap = ref(new Map<BuzhongSubPlayType, number>())

  const updateBuzhongBetAmount = ({
    play,
    amount,
  }: {
    play: BuzhongSubPlayType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    buzhongAmountBetsMap.value.set(play, amount)
  }

  const incrementBuzhongBetAmount = ({
    play,
    incrementAmount,
  }: {
    play: BuzhongSubPlayType
    incrementAmount: number
  }) => {
    const currentAmount = buzhongAmountBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    buzhongAmountBetsMap.value.set(play, newAmount)
  }

  const resetBuzhongBetAmounts = () => {
    buzhongAmountBetsMap.value.clear()
  }

  return {
    buzhongAmountBetsMap,
    updateBuzhongBetAmount,
    incrementBuzhongBetAmount,
    resetBuzhongBetAmounts,
  }
}
