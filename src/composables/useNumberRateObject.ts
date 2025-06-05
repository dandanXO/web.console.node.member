import BigNumber from 'bignumber.js'
import { computed, type Ref } from 'vue'

import { useAuthStore, useQuancheTemaZhengmaPlayStore, useXingpengPlayStore } from '@/stores'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import type { XingpengPlayType } from '@/types'
import { getValidRateChangeBn } from '@/utils/rate'

export const useNumberRateObject = (number: Ref<number>, activeXingpengOdds?: Ref<string>) => {
  const selfPlayStore = useQuancheTemaZhengmaPlayStore()
  const { getXingpengNumberRewardOptionMap, getXingpengNumberRetainOptionMap } =
    useXingpengPlayStore()
  const authStore = useAuthStore()

  const paddedNumber = computed(() => padLeadingZero(number.value, 2))

  const rewardRateObj = computed(() => {
    if (activeXingpengOdds) {
      const playType = activeXingpengOdds.value as XingpengPlayType
      const rewardRateMap = getXingpengNumberRewardOptionMap(paddedNumber.value)
      return rewardRateMap[playType]
    }

    return selfPlayStore.playStepMap[paddedNumber.value]?.reward_rate
  })

  const retainRateObj = computed(() => {
    if (activeXingpengOdds) {
      const playType = activeXingpengOdds.value as XingpengPlayType
      const retainRateMap = getXingpengNumberRetainOptionMap(paddedNumber.value)
      return retainRateMap[playType]
    }

    return selfPlayStore.playStepMap[paddedNumber.value]?.retain_rate
  })

  const rewardRate = computed<string>(() => {
    if (!rewardRateObj.value) return ''

    const baseBn = new BigNumber(rewardRateObj.value.base)
    const change0Bn = new BigNumber(rewardRateObj.value.change0)
    const change1Bn = new BigNumber(rewardRateObj.value.change1)

    return baseBn.plus(change0Bn).plus(change1Bn).toString()
  })

  const retainRate = computed<string>(() => {
    if (!retainRateObj.value) return ''

    const baseBn = new BigNumber(retainRateObj.value.base)
    const change0Bn = new BigNumber(retainRateObj.value.change0)
    const change1Bn = new BigNumber(retainRateObj.value.change1)

    return baseBn.plus(change0Bn).plus(change1Bn).toString()
  })

  const rate = computed(() =>
    toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate.value : retainRate.value, 2),
  )

  const rateTextColor = computed(() => {
    if (
      (authStore.isOddsMode && !rewardRateObj.value) ||
      (!authStore.isOddsMode && !retainRateObj.value)
    )
      return ''

    const changeBn = getValidRateChangeBn(
      authStore.isOddsMode ? rewardRateObj.value : retainRateObj.value,
    )

    return changeBn.isZero()
      ? 'text-wave-blue'
      : (authStore.isOddsMode ? !changeBn.isPositive() : changeBn.isPositive())
        ? 'text-wave-red'
        : 'text-wave-green'
  })

  const isDisabled = computed(
    () =>
      (authStore.isOddsMode && !rewardRateObj.value) ||
      (!authStore.isOddsMode && !retainRateObj.value),
  )

  const isRatePositive = computed(() => {
    const changeBn0 = new BigNumber(
      authStore.isOddsMode
        ? rewardRateObj.value?.change0 || '0'
        : retainRateObj.value?.change0 || '0',
    )

    const changeBn1 = new BigNumber(
      authStore.isOddsMode
        ? rewardRateObj.value?.change1 || '0'
        : retainRateObj.value?.change1 || '0',
    )

    const changeBn = changeBn0.plus(changeBn1)

    return authStore.isOddsMode ? !changeBn.isPositive() : changeBn.isPositive()
  })

  return {
    paddedNumber,
    rewardRate,
    retainRate,
    rate,
    rateTextColor,
    isDisabled,
    isRatePositive,
  }
}
