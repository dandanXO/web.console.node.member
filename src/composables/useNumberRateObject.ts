import BigNumber from 'bignumber.js'
import { computed, type Ref } from 'vue'

import { useGameStore } from '@/stores'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'

export const useNumberRateObject = (number: Ref<number>) => {
  const gameStore = useGameStore()
  const { getZhengmaNumberRetainRateObject, getZhengmaNumberRewardRateObject } = gameStore

  const paddedNumber = computed(() => padLeadingZero(number.value, 2))

  const rewardRateObj = computed(() => {
    if (gameStore.currentPlayId === 'ZHENGMA')
      return getZhengmaNumberRewardRateObject(gameStore.zhengmaBallIndex, paddedNumber.value)
    return gameStore.playControlRenderOptionMap.get(paddedNumber.value)?.reward_rate
  })

  const retainRateObj = computed(() => {
    if (gameStore.currentPlayId === 'ZHENGMA')
      return getZhengmaNumberRetainRateObject(gameStore.zhengmaBallIndex, paddedNumber.value)
    return gameStore.playControlRenderOptionMap.get(paddedNumber.value)?.retain_rate
  })

  const rewardRate = computed<string>(() => {
    if (!rewardRateObj.value) return ''

    const base = new BigNumber(rewardRateObj.value.base)
    const change0 = new BigNumber(rewardRateObj.value.change0)
    const change1 = new BigNumber(rewardRateObj.value.change1)

    return base.plus(change0).plus(change1).toString()
  })

  const retainRate = computed<string>(() => {
    if (!retainRateObj.value) return ''

    const base = new BigNumber(retainRateObj.value.base)
    const change0 = new BigNumber(retainRateObj.value.change0)
    const change1 = new BigNumber(retainRateObj.value.change1)

    return base.plus(change0).plus(change1).toString()
  })

  const rate = computed(() =>
    toFixedWithoutTrailingZero(gameStore.isOddsGame ? rewardRate.value : retainRate.value, 2),
  )

  const rateTextColor = computed(() => {
    if (
      (gameStore.isOddsGame && !rewardRateObj.value) ||
      (!gameStore.isOddsGame && !retainRateObj.value)
    )
      return ''

    const change1 = new BigNumber(
      gameStore.isOddsGame
        ? rewardRateObj.value?.change1 || '0'
        : retainRateObj.value?.change1 || '0',
    )

    return change1.isZero()
      ? 'text-wave-blue'
      : change1.isPositive()
        ? 'text-wave-red'
        : 'text-wave-green'
  })

  return {
    paddedNumber,
    rewardRate,
    retainRate,
    rate,
    rateTextColor,
  }
}
