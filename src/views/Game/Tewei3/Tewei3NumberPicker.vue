<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'

import { padLeadingZero } from '@/utils/numbers'
import { useGameStore } from '@/stores'

const props = defineProps<{
  number: number
  tabIndex: number
}>()

const gameStore = useGameStore()

const inputRef = ref<HTMLInputElement>()

const currentNumber = computed<number>(() => props.tabIndex * 100 + props.number)

const { toggleSelectedNumber } = gameStore

const { selectedNumbersSet } = storeToRefs(gameStore)

const handleToggleNumber = () => {
  toggleSelectedNumber(currentNumber.value)
  if (isSelected.value) inputRef.value?.focus()
}

const isSelected = computed<boolean>(() => selectedNumbersSet.value.has(currentNumber.value))
</script>

<template>
  <div
    @click="handleToggleNumber"
    :class="isSelected ? 'bg-txt-attention-light' : null"
    class="flex w-[94px] cursor-pointer items-center justify-between border-b-[1px] border-r-[1px] border-[#ECECEC] px-[4px] py-[7px]"
  >
    <div
      class="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-wave-blue font-montserrat text-[13px] font-[700] text-white"
    >
      {{ padLeadingZero(currentNumber, 3) }}
    </div>
    <div class="font-montserrat text-[16px] font-[700] text-wave-red">720</div>
  </div>
</template>
