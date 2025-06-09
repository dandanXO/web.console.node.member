<script setup lang="ts">
import { computed } from 'vue'

import { useXingpengPlayStore } from '@/stores'
import { qiuseSets } from '@/utils/constants'
import { useNumberRateObject } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'
import { padLeadingZero } from '@/utils/numbers'
import type { XingpengPlayType } from '@/types'

interface Props {
  number: number
  activeOdds: string
}

const props = defineProps<Props>()

const selfPlayStore = useXingpengPlayStore()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const rewardRateObj = computed(() => {
  const rewardRateMap = selfPlayStore.getXingpengNumberRewardOptionMap(paddedNumber.value)
  return rewardRateMap[props.activeOdds as XingpengPlayType]
})

const retainRateObj = computed(() => {
  const retainRateMap = selfPlayStore.getXingpengNumberRetainOptionMap(paddedNumber.value)
  return retainRateMap[props.activeOdds as XingpengPlayType]
})

const { rate } = useNumberRateObject({ rewardRateObj, retainRateObj })

const isSelected = computed<boolean>(() => {
  if (selfPlayStore.isZhupengLike) {
    return selfPlayStore.numberPillarMap[props.number] === selfPlayStore.currentPillarIndex
  } else {
    return selfPlayStore.selectedNumbersSet.has(props.number)
  }
})

const isNumberEnabled = computed<boolean>(() => {
  return true
  // TODO: SL-542
  // return selfPlayStore.isXingpengNumberEnabled(currentXingpengNavId.value, padLeadingZero(props.number, 2))
})

const isDisabled = computed<boolean>(() => {
  if (selfPlayStore.isZhupengLike) {
    const hasPillarIndex = selfPlayStore.numberPillarMap[props.number] !== undefined
    const isPillarNumber =
      selfPlayStore.numberPillarMap[props.number] === selfPlayStore.currentPillarIndex
    return hasPillarIndex && !isPillarNumber
  }

  return false
})

// TODO: 從後端取得被特殊標記的球號
const isMarked = computed(() => props.number === 2)

const ballBgColor = computed<string>(() => {
  if (qiuseSets.red.has(props.number)) {
    return 'bg-wave-red'
  } else if (qiuseSets.blue.has(props.number)) {
    return 'bg-wave-blue'
  } else {
    return 'bg-wave-green'
  }
})

const ballBdColor = computed<string>(() => {
  if (qiuseSets.red.has(props.number)) {
    return 'border border-[#FF7171]'
  } else if (qiuseSets.blue.has(props.number)) {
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
  return ['text-wave-blue', { '!bg-txt-attention-disable ': isDisabled.value }]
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
    :rate="rate"
    :disabled="!isNumberEnabled"
    :marked="isMarked"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="rateClass"
    @click="handleToggleNumber(number)"
  />
</template>
