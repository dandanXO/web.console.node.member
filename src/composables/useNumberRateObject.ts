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

    const baseBn = new BigNumber(rewardRateObj.value.base)
    const changeBn = new BigNumber(rewardRateObj.value.change0)

    return baseBn.plus(changeBn).toString()
  })

  const retainRate = computed<string>(() => {
    if (!retainRateObj.value) return ''

    const baseBn = new BigNumber(retainRateObj.value.base)
    const changeBn = new BigNumber(retainRateObj.value.change0)

    return baseBn.plus(changeBn).toString()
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

    const changeBn = new BigNumber(
      gameStore.isOddsGame
        ? rewardRateObj.value?.change0 || '0'
        : retainRateObj.value?.change0 || '0',
    )

    return changeBn.isZero()
      ? 'text-wave-blue'
      : (gameStore.isOddsGame ? !changeBn.isPositive() : changeBn.isPositive())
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
