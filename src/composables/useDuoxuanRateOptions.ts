import BigNumber from 'bignumber.js'
import { computed, type Ref } from 'vue'

import { useGameStore } from '@/stores'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'

export const useDuoxuanRateOptions = (number: Ref<number>) => {
  const gameStore = useGameStore()

  const paddedNumber = computed(() => padLeadingZero(number.value, 2))

  const rewardRateOpt = computed(() =>
    gameStore.getDuoxuanNumberRewardOptionMap(gameStore.currentDuoxuanId, paddedNumber.value),
  )

  const retainRateOpt = computed(() =>
    gameStore.getDuoxuanNumberRetainOptionMap(gameStore.currentDuoxuanId, paddedNumber.value),
  )

  const rateChange = computed(() => {
    const oddsGameAndNoRewardRateOpt = gameStore.isOddsGame && !rewardRateOpt.value
    const costGameAndNoRetainRateOpt = gameStore.isOddsGame && !retainRateOpt.value
    if (oddsGameAndNoRewardRateOpt || costGameAndNoRetainRateOpt) return new BigNumber('0')

    return new BigNumber(
      gameStore.isOddsGame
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
    toFixedWithoutTrailingZero(gameStore.isOddsGame ? rewardRate.value : retainRate.value, 2),
  )

  const isDisabled = computed(() => {
    return !gameStore.isDuoxuanNumberEnabled(gameStore.currentDuoxuanId, paddedNumber.value)
  })

  return {
    paddedNumber,
    rewardRateOpt,
    retainRateOpt,
    rateChange,
    rewardRate,
    retainRate,
    displayRate,
    isDisabled,
  }
}
