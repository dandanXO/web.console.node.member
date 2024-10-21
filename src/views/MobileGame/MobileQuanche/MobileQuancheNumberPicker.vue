<script setup lang="ts">
import { computed } from 'vue'
import BigNumber from 'bignumber.js'

import { useGameStore } from '@/stores'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import { ballColorSets } from '@/utils/constants'
import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const gameStore = useGameStore()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const rewardRateObj = computed(() => {
  return gameStore.playControlRenderOptionMap.get(paddedNumber.value)?.reward_rate
})

const retainRateObj = computed(() => {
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

const isSelected = computed<boolean>(() => gameStore.selectedNumbersSet.has(props.number))

const isLocked = computed<boolean>(() => {
  return !gameStore.playControlRenderOptionMap.get(paddedNumber.value)?.enabled
})

// TODO: 從後端取得被特殊標記的球號
const isTagged = computed(() => props.number === 2)

const ballBgColor = computed<string>(() => {
  if (ballColorSets.red.has(props.number)) {
    return 'bg-wave-red'
  } else if (ballColorSets.blue.has(props.number)) {
    return 'bg-wave-blue'
  } else {
    return 'bg-wave-green'
  }
})

const ballBdColor = computed<string>(() => {
  if (ballColorSets.red.has(props.number)) {
    return 'border border-[#FF7171]'
  } else if (ballColorSets.blue.has(props.number)) {
    return 'border border-[#4A9BF9]'
  } else {
    return 'border border-[#60B39F]'
  }
})

const ballClass = computed(() => {
  return [
    ballBgColor.value,
    ballBdColor.value,
    { '!border-[3px] !border-[#FFEC87]': isSelected.value },
  ]
})

const rateClass = computed(() => {
  return [rateTextColor.value, { '!bg-txt-attention-disable ': isLocked.value }]
})

const handleToggleNumber = (idx: number) => {
  gameStore.toggleSelectedNumber(idx)
}
</script>

<template>
  <MobileNumberPicker
    :rate="rate"
    :locked="isLocked"
    :tagged="isTagged"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="rateClass"
    @click="handleToggleNumber(number)"
  />
</template>
