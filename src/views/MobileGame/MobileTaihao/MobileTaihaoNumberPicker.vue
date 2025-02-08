<script setup lang="ts">
import { computed } from 'vue'
import { useGameStore } from '@/stores'
import { useNumberRateObject, useExpressPicker } from '@/composables'
import MobileNumberPicker from '../MobileNumberPicker.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()
const selectedLines = defineModel<number[]>('selectedLines', { required: true })
const selectedTens = defineModel<number[]>('selectedTens', { required: true })
const selectedOnes = defineModel<number[]>('selectedOnes', { required: true })

const gameStore = useGameStore()
const { getNumbersByLine, getNumbersByTens, getNumbersByOnes } = useExpressPicker()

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

const checkAndUpdateSelections = (number: number) => {
  // 檢查數字屬於哪個豎列
  for (let lineIndex = 0; lineIndex < 10; lineIndex++) {
    const lineNumbers = getNumbersByLine(lineIndex)
    if (lineNumbers.includes(number)) {
      // 檢查這條豎列上的所有數字是否都被選中
      const allLineNumbersSelected = lineNumbers.every((num) =>
        gameStore.selectedNumbersSet.has(num),
      )
      if (allLineNumbersSelected) {
        if (!selectedLines.value.includes(lineIndex + 1)) {
          selectedLines.value = [...selectedLines.value, lineIndex + 1]
        }
      } else {
        selectedLines.value = selectedLines.value.filter((line) => line !== lineIndex + 1)
      }
    }
  }

  // 檢查數字屬於哪個十位數
  const tensDigit = Math.floor(number / 10)
  const tensNumbers = getNumbersByTens(tensDigit)
  const allTensNumbersSelected = tensNumbers.every((num) => gameStore.selectedNumbersSet.has(num))
  if (allTensNumbersSelected) {
    if (!selectedTens.value.includes(tensDigit + 1)) {
      selectedTens.value = [...selectedTens.value, tensDigit + 1]
    }
  } else {
    selectedTens.value = selectedTens.value.filter((ten) => ten !== tensDigit + 1)
  }

  // 檢查數字屬於哪個個位數
  const onesDigit = number % 10
  const onesNumbers = getNumbersByOnes(onesDigit)
  const allOnesNumbersSelected = onesNumbers.every((num) => gameStore.selectedNumbersSet.has(num))
  if (allOnesNumbersSelected) {
    if (!selectedOnes.value.includes(onesDigit + 1)) {
      selectedOnes.value = [...selectedOnes.value, onesDigit + 1]
    }
  } else {
    selectedOnes.value = selectedOnes.value.filter((one) => one !== onesDigit + 1)
  }
}

const handleToggleNumber = (idx: number) => {
  gameStore.toggleSelectedNumber(idx)
  checkAndUpdateSelections(idx)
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
