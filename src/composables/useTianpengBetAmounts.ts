import { ref } from 'vue'
import type { TianpengBetCountType } from '@/types'
import BigNumber from 'bignumber.js'

export const useTianpengBetAmounts = () => {
  // 星碰二三四五星下注狀態，TODO: 加入 betsMap 或是另外拆 tianpengStore
  const tianpengAmountBetsMap = ref(new Map<TianpengBetCountType, number>())

  // 覆蓋星碰 TianpengBetAmountInput 下注金額
  const updateTianpengBetAmount = ({
    play,
    amount,
  }: {
    play: TianpengBetCountType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    tianpengAmountBetsMap.value.set(play, amount)
  }

  // 增加星碰 TianpengBetAmountInput 下注金額
  const incrementTianpengBetAmount = ({
    play,
    incrementAmount,
  }: {
    play: TianpengBetCountType
    incrementAmount: number
  }) => {
    const currentAmount = tianpengAmountBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    tianpengAmountBetsMap.value.set(play, newAmount)
  }

  const resetTianpengBetAmounts = () => {
    tianpengAmountBetsMap.value.clear()
  }

  return {
    tianpengAmountBetsMap,
    updateTianpengBetAmount,
    incrementTianpengBetAmount,
    resetTianpengBetAmounts,
  }
}
