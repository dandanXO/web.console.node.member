<script setup lang="ts">
import { computed } from 'vue'

import { padLeadingZero } from '@/utils/numbers'
import { useGameStore } from '@/stores'
import { useNumberRateObject } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const gameStore = useGameStore()

const isSelected = computed<boolean>(() => gameStore.selectedNumbersSet.has(props.number))
const { paddedNumber, rate } = useNumberRateObject(computed(() => props.number))

const isLocked = computed<boolean>(() => {
  return false // TODO: waiting for ws integration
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
  return ['text-wave-blue', { '!bg-txt-attention-disable ': isLocked.value }]
})

const handleToggleNumber = (idx: number) => {
  gameStore.toggleSelectedNumber(idx)
}
</script>

<template>
  <!-- TODO: rate 等待 ws 整合 -->
  <MobileNumberPicker
    :rate="rate || '2.19'"
    :locked="isLocked"
    :marked="isMarked"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="rateClass"
    @click="handleToggleNumber(number)"
  />
</template>
