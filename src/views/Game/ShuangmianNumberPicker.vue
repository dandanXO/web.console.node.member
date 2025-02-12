<script setup lang="ts">
import { computed, ref } from 'vue'

import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore } from '@/stores'
import ChipSelector from './ChipSelector.vue'

const TEMP_CHIPS = [10, 100, 500]

interface Props {
  titleColor: string
  titleText: string
}

defineProps<Props>()
const gameStore = useGameStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const betUnits = computed(() => {
  // TODO: Get units from game store
  return 0
})

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleInput = (e: Event) => {
  // TODO: patch key-value to game store
  console.log((e.target as HTMLInputElement).value)
}

const handleChipClick = (chip: number) => {
  // TODO: increment shuangmian bet units using chip selector
}
</script>
<template>
  <div class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]">
    <div
      class="flex items-center justify-center text-nowrap pl-[10px] text-[12px] font-[700]"
      :class="`text-${titleColor}`"
    >
      {{ titleText }}
    </div>

    <div class="dropdown dropdown-top">
      <input
        class="input input-sm mr-1 flex w-[65px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
        :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
        type="number"
        ref="inputRef"
        :value="betUnits"
        @input="handleInput"
        @focus="handleInputFocus"
        :placeholder="gameStore.isOddsGame ? '0' : '0.00'"
        @keydown="preventNonNumberKeyDown"
        :min="gameStore.minBetUnits"
        :max="gameStore.maxBetUnits"
        :step="gameStore.minBetUnits"
      />
      <ChipSelector
        :chips="TEMP_CHIPS"
        :inputRef="inputRef"
        :onChipClick="handleChipClick"
        v-model:isVisible="isChipSelectorVisible"
      />
    </div>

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
  appearance: textfield; /* For Firefox */
  -moz-appearance: textfield; /* For older versions of Firefox */
}
</style>
