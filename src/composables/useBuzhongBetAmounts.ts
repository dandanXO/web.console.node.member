import { ref } from 'vue'
import BigNumber from 'bignumber.js'
import type { DuoXuanBuZhongPlayType } from '@/types'

export const useBuzhongBetAmounts = () => {
  const buzhongAmountBetsMap = ref(new Map<DuoXuanBuZhongPlayType, number>())

  const updateBuzhongBetAmount = ({
    play,
    amount,
  }: {
    play: DuoXuanBuZhongPlayType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    buzhongAmountBetsMap.value.set(play, amount)
  }

  const incrementBuzhongBetAmount = ({
    play,
    incrementAmount,
  }: {
    play: DuoXuanBuZhongPlayType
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
