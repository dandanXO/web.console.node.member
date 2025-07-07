<script setup lang="ts">
import { computed } from 'vue'

import { useTaihaoPlayStore } from '@/stores'
import { useNumberRateObject } from '@/composables'
import { padLeadingZero } from '@/utils/numbers'

import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const { rate, rateTextColor } = useNumberRateObject({
  rewardRateObj: computed(() => selfPlayStore.playStepMap[paddedNumber.value]?.reward_rate),
  retainRateObj: computed(() => selfPlayStore.playStepMap[paddedNumber.value]?.retain_rate),
})

const selfPlayStore = useTaihaoPlayStore()

const isSelected = computed<boolean>(() => selfPlayStore.selectedNumbersSet.has(props.number))

const isNumberEnabled = computed<boolean>(() => {
  return selfPlayStore.playStepMap[paddedNumber.value]?.enabled || false
})

// TODO: 從後端取得被特殊標記的球號
const isMarked = computed(() => props.number === 2)

const ballClass = computed(() => {
  return [
    'bg-gradient-to-b from-[#3F78CE] to-[#3F78CE]',
    'border border-[#4A9BF9]',
    { '!border-[3px] !border-[#FFEC87]': isSelected.value },
  ]
})

const rateClass = computed(() => {
  return [rateTextColor.value, { '!bg-txt-attention-disable ': !isNumberEnabled.value }]
})

const handleToggleNumber = (index: number) => {
  selfPlayStore.toggleSelectedNumber(index)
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
