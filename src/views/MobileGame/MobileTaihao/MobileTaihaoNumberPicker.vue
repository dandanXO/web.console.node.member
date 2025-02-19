<script setup lang="ts">
import { computed } from 'vue'

import { useGameStore } from '@/stores'
import { useNumberRateObject } from '@/composables'

interface Props {
  number: number
}

const props = defineProps<Props>()

const gameStore = useGameStore()

const isSelected = computed<boolean>(() => gameStore.selectedNumbersSet.has(props.number))
const { paddedNumber, rate } = useNumberRateObject(computed(() => props.number))

const isNumberEnabled = computed<boolean>(() => {
  // TODO: 從 render option 取得
  return true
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
  return ['text-wave-blue', { '!bg-txt-attention-disable ': !isNumberEnabled.value }]
})

const handleToggleNumber = (index: number) => {
  gameStore.toggleSelectedNumber(index)
}
</script>

<template>
  <!-- TODO: rate 等待 ws 整合 -->
  <div
    class="relative flex h-[56px] w-[63px] pt-4"
    :class="{ 'pointer-events-none': !isNumberEnabled }"
  >
    <div
      class="absolute left-1/2 flex h-[33px] w-[35px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[20px] font-black shadow-[0_0_4px_0_#00000040]"
      :class="ballClass"
      style="font-family: Arial Black"
      @click="handleToggleNumber(number)"
    >
      {{ paddedNumber }}

      <div
        v-if="isMarked"
        class="absolute bottom-0 left-1/2 h-[7px] w-[7px] -translate-x-1/2 translate-y-1 rounded-full bg-[#FBCC2D]"
      ></div>
    </div>

    <div
      class="h-[40px] w-full rounded-[3px] bg-white px-1 pb-[1px] pt-[20px] text-center font-roboto text-[15px] font-black shadow-[0_0_4px_0_#FFFFFFBD]"
      :class="rateClass"
    >
      {{ rate || '2.19' }}
    </div>
  </div>
</template>
