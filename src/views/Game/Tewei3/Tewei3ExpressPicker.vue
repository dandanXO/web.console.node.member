<!-- TODO: 這個 SFC 沒必要，直接用 ExpressPicker 即可 -->
<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore, useTewei3PlayStore } from '@/stores'

const gameStore = useGameStore()

const expressEnterNumber = ref()

const selfPlayStore = useTewei3PlayStore()
const { selectedNumbersSet } = storeToRefs(gameStore)

const minNumber = 0
const maxNumber = 999

const validateEnterNumber = (num: number) => {
  return Number.isInteger(num) && num >= minNumber && num <= maxNumber
}

const handleEnterKeydown = () => {
  const parsedNum = parseInt(expressEnterNumber.value)
  if (expressEnterNumber.value !== '' && validateEnterNumber(parsedNum)) {
    if (!selectedNumbersSet.value.has(parsedNum)) {
      selfPlayStore.toggleSelectedNumber(parsedNum)
    }
    expressEnterNumber.value = ''
  }
}
</script>
<template>
  <div
    class="flex min-w-[200px] flex-col rounded-bl-[20px] bg-[#494949] px-[10px] py-[8px] text-white"
  >
    <div class="flex flex-col gap-2">
      <div class="flex justify-between">
        <div class="text-[13px] font-[700]">
          {{ $t('tewei3.expressPickNumber') }}
        </div>
        <div class="font-noto-sans-tc text-[12px] text-white">
          {{ $t('tewei3.pressEnter') }}
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div class="text-[13px]">{{ $t('tewei3.number') }}</div>
        <input
          v-model="expressEnterNumber"
          @keydown="preventNonNumberKeyDown"
          @keypress.enter="handleEnterKeydown"
          :min="minNumber"
          :max="maxNumber"
          step="1"
          type="number"
          placeholder="0"
          class="input input-xs w-[146px] rounded-[3px] bg-[#D7D7D7] px-[8px] py-[2px] text-right text-[12px] font-[500] text-txt-card-base focus:outline-none focus:placeholder:text-transparent"
          :class="`${expressEnterNumber ? 'border-wave-blue bg-[#929292] bg-gradient-to-b from-white to-white text-txt-card-base' : 'bg-bw-200 text-txt-card-base'}`"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
/** 隱藏 input tag type=number 瀏覽器預設 style */
input {
  -webkit-box-sizing: border-box; /* Safari/Chrome, other WebKit */
  -moz-box-sizing: border-box; /* Firefox, other Gecko */
  box-sizing: border-box; /* Opera/IE 8+ */
}

/** 隱藏 input tag type=number 瀏覽器預設 style */
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/** 隱藏 input tag type=number 瀏覽器預設 style */
input[type='number'] {
  appearance: textfield; /* For Firefox */
  -moz-appearance: textfield; /* For older versions of Firefox */
}
</style>
