<script setup lang="ts">
import { computed } from 'vue'

import { useGameStore, useQuancheTemaZhengmaPlayStore } from '@/stores'
import { qiuseSets } from '@/utils/constants'
import { useNumberRateObject } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const gameStore = useGameStore()

const { paddedNumber, rate, rateTextColor } = useNumberRateObject(computed(() => props.number))

const isSelected = computed<boolean>(() => gameStore.selectedNumbersSet.has(props.number))

const isNumberEnabled = computed<boolean>(() => {
  return !!selfPlayStore.playStepMap[paddedNumber.value]?.enabled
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
  return [rateTextColor.value, { '!bg-txt-attention-disable ': !isNumberEnabled.value }]
})

const handleToggleNumber = (idx: number) => {
  gameStore.toggleSelectedNumber(idx)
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
