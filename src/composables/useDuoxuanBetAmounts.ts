import { ref } from 'vue'
import BigNumber from 'bignumber.js'
import type { DuoxuanBuzhongPlayType } from '@/types'

export const useDuoxuanBetAmounts = () => {
  const duoxuanAmountBetsMap = ref(new Map<DuoxuanBuzhongPlayType, number>())

  const updateDuoxuanBetAmount = ({
    play,
    amount,
  }: {
    play: DuoxuanBuzhongPlayType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    duoxuanAmountBetsMap.value.set(play, amount)
  }

  const incrementDuoxuanBetAmount = ({
    play,
    incrementAmount,
  }: {
    play: DuoxuanBuzhongPlayType
    incrementAmount: number
  }) => {
    const currentAmount = duoxuanAmountBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    duoxuanAmountBetsMap.value.set(play, newAmount)
  }

  const resetDuoxuanBetAmounts = () => {
    duoxuanAmountBetsMap.value.clear()
  }

  return {
    duoxuanAmountBetsMap,
    updateDuoxuanBetAmount,
    incrementDuoxuanBetAmount,
    resetDuoxuanBetAmounts,
  }
}
