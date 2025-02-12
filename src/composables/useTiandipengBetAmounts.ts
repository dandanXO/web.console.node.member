import { ref } from 'vue'
import type { TiandipengBetCountType } from '@/types'
import BigNumber from 'bignumber.js'

export const useTiandipengBetAmounts = () => {
  // 星碰二三四五星下注狀態，TODO: 加入 betsMap 或是另外拆 tiandipengStore
  const tiandipengAmountBetsMap = ref(new Map<TiandipengBetCountType, number>())

  // 覆蓋星碰 TiandipengBetAmountInput 下注金額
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

  // 增加星碰 TiandipengBetAmountInput 下注金額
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
