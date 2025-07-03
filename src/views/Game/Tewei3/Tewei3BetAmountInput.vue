<script setup lang="ts">
import { ref } from 'vue'

import { useAuthStore, useBetStore, useGameStore, useTewei3PlayStore } from '@/stores'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '../ChipSelector.vue'

const authStore = useAuthStore()
const gameStore = useGameStore()
const selfPlayStore = useTewei3PlayStore()
const betStore = useBetStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  selfPlayStore.updateTewei3BetAmount(amount)

  for (const number of selfPlayStore.selectedNumbersSet) {
    betStore.updateDanmaBetsMap(number.toString(), amount)
  }
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  selfPlayStore.updateTewei3BetAmount(selfPlayStore.tewei3BetAmount + chip)

  for (const number of selfPlayStore.selectedNumbersSet) {
    betStore.updateDanmaBetsMap(number.toString(), selfPlayStore.tewei3BetAmount)
  }
}
</script>

<template>
  <div class="flex items-center gap-2.5">
    <div class="text-nowrap text-[13px] font-medium text-txt-card-tit">
      {{ $t('betDashboard.betAmount') }}
    </div>

    <div class="relative">
      <input
        ref="inputRef"
        type="number"
        class="focus:border-1 input h-6 w-[168px] rounded-[3px] bg-bw-200 pr-6 text-end text-[12px] text-txt-card-base focus:border-none focus:outline-none focus:placeholder:text-transparent disabled:bg-bw-300"
        :class="{
          'border-none': !selfPlayStore.tewei3BetAmount,
          'border-1 border-wave-blue bg-[#929292] bg-gradient-to-b from-white to-white text-txt-card-base':
            selfPlayStore.tewei3BetAmount,
        }"
        :value="selfPlayStore.tewei3BetAmount || undefined"
        :placeholder="authStore.isOddsMode ? '0' : '0.00'"
        @input="handleInput"
        @keydown="preventNonNumberKeyDown"
        @focus="handleInputFocus"
      />
      <ChipSelector
        class="absolute -top-1 right-0 -translate-y-full"
        :chips="CHIP_AMOUNTS"
        :inputRef="inputRef"
        :onChipClick="handleChipClick"
        v-model:isVisible="isChipSelectorVisible"
      />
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
