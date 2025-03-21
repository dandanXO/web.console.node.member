<script setup lang="ts">
import { computed } from 'vue'

import { useGameStore } from '@/stores'
import { qiuseSets, DUOXUAN_MAX_NUMS } from '@/utils/constants'
import { useNumberRateObject } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const gameStore = useGameStore()

const { paddedNumber } = useNumberRateObject(computed(() => props.number))

const isSelected = computed<boolean>(() => {
  if (gameStore.isDuoxuanDuozu) {
    return gameStore.numberPillarMap[props.number] === gameStore.currentPillarIndex
  } else {
    return gameStore.selectedNumbersSet.has(props.number)
  }
})

const isLocked = computed<boolean>(() => {
  return false
})

const isDisabled = computed<boolean>(() => {
  if (gameStore.isDuoxuanDuozu) {
    const hasPillarIndex = gameStore.numberPillarMap[props.number] !== undefined
    const isPillarNumber = gameStore.numberPillarMap[props.number] === gameStore.currentPillarIndex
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
  if (gameStore.isDuoxuanDuozu) {
    gameStore.togglePillarNumber(idx)
  } else {
    const maxPeng = DUOXUAN_MAX_NUMS[gameStore.currentDuoxuanId]
    const reachLimit = gameStore.selectedNumbersSet.size >= maxPeng
    const hasNumber = gameStore.selectedNumbersSet.has(idx)
    if (reachLimit && !hasNumber) return

    gameStore.toggleSelectedNumber(idx)
  }
}
</script>

<template>
  <MobileNumberPicker
    :rate="'76.4'"
    :locked="isLocked"
    :marked="isMarked"
    :number="paddedNumber"
    :selected="isSelected"
    :ball-class="ballClass"
    :rate-class="rateClass"
    @click="handleToggleNumber(number)"
  />
</template>
