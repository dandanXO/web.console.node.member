import { ref } from 'vue'
import type { XingpengPlayType } from '@/types'
import BigNumber from 'bignumber.js'

export const useXingpengAmountBets = () => {
  // 星碰二三四五星下注狀態，TODO: 加入 betsMap 或是另外拆 xingpengStore
  const xingpengAmountBetsMap = ref(new Map<XingpengPlayType, number>())

  // 覆蓋星碰 XingpengBetAmountInput 下注金額
  const updateXingpengBetAmount = ({
    play,
    amount,
  }: {
    play: XingpengPlayType
    amount: number
  }) => {
    // TODO: Need to validate both number & units (SL-100)
    xingpengAmountBetsMap.value.set(play, amount)
  }

  // 增加星碰 XingpengBetAmountInput 下注金額
  const incrementXingpengBetAmount = ({
    play,
    incrementAmount,
  }: {
    play: XingpengPlayType
    incrementAmount: number
  }) => {
    const currentAmount = xingpengAmountBetsMap.value.get(play) || 0
    const newAmount = new BigNumber(currentAmount).plus(incrementAmount).toNumber()
    // TODO: Need to validate both number & newUnits (SL-100)
    xingpengAmountBetsMap.value.set(play, newAmount)
  }

  const resetXingpengBetAmounts = () => {
    xingpengAmountBetsMap.value.clear()
  }

  return {
    xingpengAmountBetsMap,
    updateXingpengBetAmount,
    incrementXingpengBetAmount,
    resetXingpengBetAmounts,
  }
}
