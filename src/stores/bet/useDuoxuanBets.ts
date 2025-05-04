import { ref } from 'vue'
import BigNumber from 'bignumber.js'
import type { DuoxuanBuzhongPlayType } from '@/types'

export const useDuoxuanBets = () => {
  const duoxuanBetsMap = ref(new Map<DuoxuanBuzhongPlayType, number>())

  const updateDuoxuanBetsMap = ({
    play,
    amount,
  }: {
    play: DuoxuanBuzhongPlayType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    duoxuanBetsMap.value.set(play, amount)
  }

  const incrementDuoxuanBetsMap = ({
    play,
    incrementAmount,
  }: {
    play: DuoxuanBuzhongPlayType
    incrementAmount: number
  }) => {
    const currentAmount = duoxuanBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    duoxuanBetsMap.value.set(play, newAmount)
  }

  const resetDuoxuanBetsMap = () => {
    duoxuanBetsMap.value.clear()
  }

  return {
    duoxuanBetsMap,
    updateDuoxuanBetsMap,
    incrementDuoxuanBetsMap,
    resetDuoxuanBetsMap,
  }
}
