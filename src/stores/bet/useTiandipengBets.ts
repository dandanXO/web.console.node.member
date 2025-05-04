import { ref } from 'vue'
import BigNumber from 'bignumber.js'
import type { TiandipengBetCountType } from '@/types'

export const useTiandipengBets = () => {
  const tiandipengBetsMap = ref(new Map<TiandipengBetCountType, number>())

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

  const resetTiandipengBetsMap = () => {
    tiandipengBetsMap.value.clear()
  }

  return {
    tiandipengBetsMap,
    updateTiandipengBetsMap,
    incrementTiandipengBetsMap,
    resetTiandipengBetsMap,
  }
}
