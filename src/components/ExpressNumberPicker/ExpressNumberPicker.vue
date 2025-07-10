<script setup lang="ts">
import { ref, withDefaults } from 'vue'

import { preventNonNumberKeyDown } from '@/utils/keyboard'

interface Props {
  minNumber: number
  maxNumber: number
  translationPrefix: string
  selectedNumbersSet: Set<number>
  toggleSelectedNumber: (num: number) => void
  customValidator?: (num: number) => boolean
}

const props = withDefaults(defineProps<Props>(), {})

const expressEnterNumber = ref()

const validateEnterNumber = (num: number) => {
  const basicValidation = Number.isInteger(num) && num >= props.minNumber && num <= props.maxNumber

  if (props.customValidator) {
    return basicValidation && props.customValidator(num)
  }

  return basicValidation
}

const handleEnterKeydown = () => {
  const parsedNum = parseInt(expressEnterNumber.value)
  if (expressEnterNumber.value !== '' && validateEnterNumber(parsedNum)) {
    if (!props.selectedNumbersSet.has(parsedNum)) {
      props.toggleSelectedNumber(parsedNum)
    }
    expressEnterNumber.value = ''
  }
}
</script>
<template>
  <div
    class="flex min-w-[200px] flex-col rounded-tl-[20px] bg-[#494949] px-[10px] py-[8px] text-white"
  >
    <div class="flex flex-col gap-2">
      <div class="flex justify-between">
        <div class="text-[13px] font-[700]">
          {{ $t(`${translationPrefix}.expressPickNumber`) }}
        </div>
        <div class="font-noto-sans-tc text-[12px] text-white">
          {{ $t(`${translationPrefix}.pressEnter`) }}
        </div>
      </div>

      <div class="flex items-center justify-between">
        <div class="text-[13px]">{{ $t(`${translationPrefix}.number`) }}</div>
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
