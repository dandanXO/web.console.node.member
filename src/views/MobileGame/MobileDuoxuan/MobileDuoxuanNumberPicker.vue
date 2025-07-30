<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'

import { useAuthStore, useGameStore, useDuoxuanPlayStore } from '@/stores'
import { DUOXUAN_MAX_NUMS, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'

import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const selfPlayStore = useDuoxuanPlayStore()
const authStore = useAuthStore()
const gameStore = useGameStore()
const { qiuseSets } = storeToRefs(gameStore)

const paddedNumber = computed(() => padLeadingZero(props.number, 2))
const rateChange = computed(() => selfPlayStore.getNumberRateChange(paddedNumber.value))
const displayRate = computed(() => selfPlayStore.getNumberDisplayRate(paddedNumber.value))
const isDisabled = computed(() => selfPlayStore.isNumberDisabled(paddedNumber.value))

const isSelected = computed<boolean>(() => {
  if (selfPlayStore.isDuoxuanDuozu) {
    return selfPlayStore.getCurrentDuozuNumberSet().includes(props.number)
  } else {
    return selfPlayStore.selectedNumbersSet.has(props.number)
  }
})

// TODO:
const isLocked = computed<boolean>(() => {
  return false
})

// TODO:
const isMarked = computed(() => {
  return false
})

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

const rateColorClass = computed(() => {
  if (rateChange.value.isZero()) return 'text-wave-blue'
  const isOddsGamePositive = authStore.isOddsMode && !rateChange.value.isPositive()
  const isCostGamePositive = !authStore.isOddsMode && rateChange.value.isPositive()
  return isOddsGamePositive || isCostGamePositive ? 'text-wave-red' : 'text-wave-green'
})

const rateClass = computed(() => {
  return [rateColorClass.value, { '!bg-txt-attention-disable ': isDisabled.value }]
})

const handleToggleFuxuanNumber = (number: number) => {
  const maxPeng = DUOXUAN_MAX_NUMS[selfPlayStore.currentDuoxuanId]
  const reachLimit = selfPlayStore.selectedNumbersSet.size >= maxPeng
  const hasNumber = selfPlayStore.selectedNumbersSet.has(number)
  if (reachLimit && !hasNumber) return

  selfPlayStore.toggleSelectedNumber(number)
}

const handleToggleDuozuNumber = (number: number) => {
  const currentSet = selfPlayStore.getCurrentDuozuNumberSet()
  const duozuSetNum = DUOXUAN_DUOZU_NUMS[selfPlayStore.currentDuoxuanId]
  if (currentSet.length < duozuSetNum) {
    selfPlayStore.toggleDuozuSelectedNumber(number)
  }
}

const handleToggleNumber = (number: number) => {
  if (selfPlayStore.isDuoxuanFuxuan) {
    handleToggleFuxuanNumber(number)
  } else if (selfPlayStore.isDuoxuanDuozu) {
    handleToggleDuozuNumber(number)
  }
}
</script>

<template>
  <MobileNumberPicker
    :disabled="isDisabled"
    :rate="displayRate"
    :locked="isLocked"
    :marked="isMarked"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="rateClass"
    @click="handleToggleNumber(number)"
  />
</template>
