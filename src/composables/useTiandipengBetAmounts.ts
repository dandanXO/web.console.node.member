import { ref } from 'vue'
import type { TiandipengBetCountType } from '@/types'
import BigNumber from 'bignumber.js'

export const useTiandipengBetAmounts = () => {
  const tiandipengAmountBetsMap = ref(new Map<TiandipengBetCountType, number>())

  const updateTiandipengBetAmount = ({
    play,
    amount,
  }: {
    play: TiandipengBetCountType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    tiandipengAmountBetsMap.value.set(play, amount)
  }

  const incrementTiandipengBetAmount = ({
    play,
    incrementAmount,
  }: {
    play: TiandipengBetCountType
    incrementAmount: number
  }) => {
    const currentAmount = tiandipengAmountBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    tiandipengAmountBetsMap.value.set(play, newAmount)
  }

  const resetTiandipengBetAmounts = () => {
    tiandipengAmountBetsMap.value.clear()
  }

  return {
    tiandipengAmountBetsMap,
    updateTiandipengBetAmount,
    incrementTiandipengBetAmount,
    resetTiandipengBetAmounts,
  }
}
