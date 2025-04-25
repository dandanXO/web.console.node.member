import BigNumber from 'bignumber.js'
import { computed, type Ref } from 'vue'

import { useGameStore, useAuthStore, useDuoxuanPlayStore } from '@/stores'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'

export const useDuoxuanRateOptions = (number: Ref<number>) => {
  const selfPlayStore = useDuoxuanPlayStore()
  const gameStore = useGameStore()
  const authStore = useAuthStore()

  const paddedNumber = computed(() => padLeadingZero(number.value, 2))

  const rewardRateOpt = computed(() =>
    selfPlayStore.getDuoxuanNumberRewardOptionMap(gameStore.currentDuoxuanId, paddedNumber.value),
  )

  const retainRateOpt = computed(() =>
    selfPlayStore.getDuoxuanNumberRetainOptionMap(gameStore.currentDuoxuanId, paddedNumber.value),
  )

  const rateChange = computed(() => {
    const oddsGameAndNoRewardRateOpt = authStore.isOddsMode && !rewardRateOpt.value
    const costGameAndNoRetainRateOpt = !authStore.isOddsMode && !retainRateOpt.value
    if (oddsGameAndNoRewardRateOpt || costGameAndNoRetainRateOpt) return new BigNumber('0')

    return new BigNumber(
      authStore.isOddsMode
        ? rewardRateOpt.value?.change0 || '0'
        : retainRateOpt.value?.change0 || '0',
    )
  })

  const rewardRate = computed(() => {
    if (!rewardRateOpt.value) return ''

    const baseBn = new BigNumber(rewardRateOpt.value.base)
    const changeBn = new BigNumber(rewardRateOpt.value.change0)
    return baseBn.plus(changeBn).toString()
  })

  const retainRate = computed(() => {
    if (!retainRateOpt.value) return ''

    const baseBn = new BigNumber(retainRateOpt.value.base)
    const changeBn = new BigNumber(retainRateOpt.value.change0)
    return baseBn.plus(changeBn).toString()
  })

  const displayRate = computed(() =>
    toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate.value : retainRate.value, 2),
  )

  const isDisabled = computed(() => {
    const oddsGameAndNoRewardRateOpt = authStore.isOddsMode && !rewardRateOpt.value
    const costGameAndNoRetainRateOpt = !authStore.isOddsMode && !retainRateOpt.value
    return oddsGameAndNoRewardRateOpt || costGameAndNoRetainRateOpt
  })

  const rateTextColor = computed(() => {
    if (!rateChange.value) return ''

    return authStore.isOddsMode
      ? !rateChange.value.isPositive()
        ? 'text-wave-red'
        : 'text-wave-green'
      : rateChange.value.isPositive()
        ? 'text-wave-red'
        : 'text-wave-green'
  })

  const rate = computed(() =>
    toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate.value : retainRate.value, 2),
  )

  return {
    paddedNumber,
    rewardRateOpt,
    retainRateOpt,
    rateChange,
    rewardRate,
    retainRate,
    displayRate,
    isDisabled,
    rateTextColor,
    rate,
  }
}
