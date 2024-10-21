<script setup lang="ts">
import { computed } from 'vue'

import { useGameStore } from '@/stores'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import { ballColorSets } from '@/utils/constants'
import BigNumber from 'bignumber.js'

interface Props {
  number: number
}

const props = defineProps<Props>()

const gameStore = useGameStore()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const rewardRateObj = computed(() => {
  if (gameStore.currentPlayId === 'ZHENGMA')
    return gameStore.getZhengmaNumberRewardRateObject(
      gameStore.zhengmaBallIndex,
      paddedNumber.value,
    )
  return gameStore.playControlRenderOptionMap.get(paddedNumber.value)?.reward_rate
})

const retainRateObj = computed(() => {
  if (gameStore.currentPlayId === 'ZHENGMA')
    return gameStore.getZhengmaNumberRetainRateObject(
      gameStore.zhengmaBallIndex,
      paddedNumber.value,
    )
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

const rateDisplayClasses = computed(() => {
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
  if (gameStore.currentPlayId === 'ZHENGMA')
    return !gameStore.isZhengmaNumberEnabled(gameStore.zhengmaBallIndex, paddedNumber.value)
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

const handleToggleNumber = (idx: number) => {
  gameStore.toggleSelectedNumber(idx)
}
</script>

<template>
  <div
    class="relative flex h-[56px] w-[63px] pt-4"
    :class="{ 'pointer-events-none': isLocked }"
    @click="handleToggleNumber(number)"
  >
    <div
      class="absolute left-1/2 flex h-[39px] w-[41px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[20px] font-black shadow-[0_0_4px_0_#00000040]"
      :class="ballClass"
      style="font-family: Arial Black"
    >
      {{ paddedNumber }}

      <div
        v-if="isTagged"
        class="absolute bottom-0 left-1/2 h-[7px] w-[7px] -translate-x-1/2 translate-y-1 rounded-full bg-[#FBCC2D]"
      ></div>
    </div>

    <div
      class="h-10 w-full rounded-[3px] bg-white px-1 pt-5 text-center font-roboto text-[15px] font-black shadow-[0_0_4px_0_#FFFFFFBD]"
      :class="[rateDisplayClasses, { '!bg-txt-attention-disable ': isLocked }]"
    >
      {{ toFixedWithoutTrailingZero(gameStore.isOddsGame ? rewardRate : retainRate, 2) }}
    </div>
  </div>
</template>
