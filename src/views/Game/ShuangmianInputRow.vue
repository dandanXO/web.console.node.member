<script setup lang="ts">
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore } from '@/stores'

interface Props {
  titleColor: string
  titleText: string
}

defineProps<Props>()
const model = defineModel()

const gameStore = useGameStore()
</script>
<template>
  <div class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]">
    <div
      class="flex items-center justify-center text-nowrap pl-[10px] text-[12px] font-[700]"
      :class="`text-${titleColor}`"
    >
      {{ titleText }}
    </div>

    <input
      class="input input-sm mr-1 flex w-[65px] min-w-[45px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
      :class="`${model ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
      type="number"
      ref="inputRef"
      v-model="model"
      placeholder="0.00"
      @keydown="preventNonNumberKeyDown"
      :min="gameStore.minBetUnits"
      :max="gameStore.maxBetUnits"
      :step="gameStore.minBetUnits"
    />

    <div class="flex items-center justify-center text-[16px] font-[700] text-txt-base">
      <!-- TODO: Data from WS -->
      1.98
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
  -moz-appearance: textfield; /* For Firefox */
}
</style>
