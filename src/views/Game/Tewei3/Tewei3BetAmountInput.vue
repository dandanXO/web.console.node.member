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

const handleClearInput = () => {
  selfPlayStore.updateTewei3BetAmount(0)

  for (const number of selfPlayStore.selectedNumbersSet) {
    betStore.updateDanmaBetsMap(number.toString(), 0)
  }
}
</script>

<template>
  <div class="flex items-center gap-2.5">
    <div class="text-nowrap text-[13px] font-medium text-txt-card-tit">
      {{ $t('betDashboard.betAmount') }}
    </div>

    <div class="relative">
      <label
        class="input flex h-6 w-[168px] items-center gap-[3px] rounded-[3px] pr-3 focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base disabled:bg-bw-300"
        :class="{
          'bg-bw-200 text-txt-card-base': !selfPlayStore.tewei3BetAmount,
          'border-wave-blue bg-white text-txt-card-base': selfPlayStore.tewei3BetAmount,
        }"
      >
        <input
          ref="inputRef"
          type="number"
          class="flex-1 border-none text-end text-[12px] outline-none placeholder:text-txt-card-base"
          :value="selfPlayStore.tewei3BetAmount || undefined"
          :placeholder="authStore.isOddsMode ? '0' : '0.00'"
          @input="handleInput"
          @keydown="preventNonNumberKeyDown"
          @focus="handleInputFocus"
        />
        <img
          v-show="selfPlayStore.tewei3BetAmount"
          class="mr-[-8px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
          src="@/assets/images/modal-close-icon.svg"
          alt="close button"
          @click="handleClearInput"
        />
      </label>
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
