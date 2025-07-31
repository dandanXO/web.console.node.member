<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import { useXingpengPlayStore, useGameStore } from '@/stores'
import { useNumberRateObject } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'
import { padLeadingZero } from '@/utils/numbers'
import type { XingpengPlayType } from '@/types'
import { formatXingpengRate } from '@/utils/play'

interface Props {
  number: number
  activeOdds: string
}

const props = defineProps<Props>()

const selfPlayStore = useXingpengPlayStore()
const gameStore = useGameStore()
const { qiuseSets } = storeToRefs(gameStore)

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const { rate, rateTextColor } = useNumberRateObject({
  rewardRateObj: computed(
    () =>
      selfPlayStore.getXingpengNumberRewardOptionMap(paddedNumber.value)[
        props.activeOdds as XingpengPlayType
      ],
  ),
  retainRateObj: computed(
    () =>
      selfPlayStore.getXingpengNumberRetainOptionMap(paddedNumber.value)[
        props.activeOdds as XingpengPlayType
      ],
  ),
})

const isSelected = computed<boolean>(() => {
  if (selfPlayStore.isZhupengLike) {
    return selfPlayStore.numberPillarMap[props.number] === selfPlayStore.currentPillarIndex
  } else {
    return selfPlayStore.selectedNumbersSet.has(props.number)
  }
})

const isNumberSelectedByOtherPillar = computed<boolean>(() => {
  if (selfPlayStore.isZhupengLike) {
    const hasPillarIndex = selfPlayStore.numberPillarMap[props.number] !== undefined
    return (
      hasPillarIndex &&
      selfPlayStore.numberPillarMap[props.number] !== selfPlayStore.currentPillarIndex
    )
  }

  return false
})

const isNumberEnabled = computed<boolean>(() => {
  return !!selfPlayStore.isXingpengNumberEnabled(
    props.activeOdds as XingpengPlayType,
    paddedNumber.value,
  )
})

// TODO: 從後端取得被特殊標記的球號
const isMarked = computed(() => props.number === 2)

const ballBgColor = computed<string>(() => {
  if (qiuseSets.value.red.has(props.number)) {
    return 'bg-wave-red'
  } else if (qiuseSets.value.blue.has(props.number)) {
    return 'bg-wave-blue'
  } else {
    return 'bg-wave-green'
  }
})

const ballBdColor = computed<string>(() => {
  if (qiuseSets.value.red.has(props.number)) {
    return 'border border-[#FF7171]'
  } else if (qiuseSets.value.blue.has(props.number)) {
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
  return [rateTextColor.value, { '!bg-txt-attention-disable ': !isNumberEnabled.value }]
})

const handleToggleNumber = (idx: number) => {
  if (selfPlayStore.isZhupengLike) {
    selfPlayStore.togglePillarNumber(idx)
  } else {
    selfPlayStore.toggleSelectedNumber(idx)
  }
}
</script>

<template>
  <MobileNumberPicker
    :rate="formatXingpengRate(rate)"
    :disabled="isNumberSelectedByOtherPillar || !isNumberEnabled"
    :marked="isMarked"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="rateClass"
    @click="handleToggleNumber(number)"
  />
</template>
