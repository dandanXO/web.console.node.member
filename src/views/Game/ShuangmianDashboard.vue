<script setup lang="ts">
import { ref } from 'vue'

import { useGameStore } from '@/stores'
import { preventNonNumberKeyDown } from '@/utils/keyboard'

// TODO: From game store
const betUnits = ref()

const gameStore = useGameStore()

// TODO: Update to game store
const handleInput = (e: Event) => {
  betUnits.value = +(e.target as HTMLInputElement).value
}

const handleClearNumberPickers = () => {
  gameStore.resetNumberPickers()
}
</script>
<template>
  <div class="flex min-w-[200px] flex-col font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <div class="text-[14px] font-[700] leading-[23px] text-white">
        <template v-if="gameStore.currentPlayId === 'QUANCHE'">
          {{ $t('shuangmianDashboard.quancheTitle') }}
        </template>
      </div>
    </div>

    <!-- Inputs -->
    <div class="flex flex-1 flex-col bg-white py-[10px]">
      <!-- TODO: Make into SFC -->
      <div class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]">
        <div
          class="flex items-center justify-center text-nowrap pl-[10px] text-[12px] font-[700] text-wave-red"
        >
          {{ $t('shuangmianDashboard.quancheBiggerThan') }}
        </div>

        <input
          class="input input-sm mr-1 flex w-[65px] min-w-[45px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
          :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
          type="number"
          ref="inputRef"
          :value="betUnits"
          @input="handleInput"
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

      <div class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]">
        <div
          class="flex items-center justify-center text-nowrap pl-[10px] text-[12px] font-[700] text-wave-blue"
        >
          {{ $t('shuangmianDashboard.quancheSmallerThan') }}
        </div>

        <input
          class="input input-sm mr-1 flex w-[65px] min-w-[45px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
          :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
          type="number"
          ref="inputRef"
          :value="betUnits"
          @input="handleInput"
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

      <div class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]">
        <div
          class="flex items-center justify-center pl-[10px] text-[12px] font-[700] text-wave-red"
        >
          {{ $t('shuangmianDashboard.oddNumber') }}
        </div>

        <input
          class="input input-sm mr-1 flex w-[65px] min-w-[45px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
          :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
          type="number"
          ref="inputRef"
          :value="betUnits"
          @input="handleInput"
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

      <div class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]">
        <div
          class="flex items-center justify-center pl-[10px] text-[12px] font-[700] text-wave-blue"
        >
          {{ $t('shuangmianDashboard.evenNumber') }}
        </div>

        <input
          class="input input-sm mr-1 flex w-[65px] min-w-[45px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
          :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
          type="number"
          ref="inputRef"
          :value="betUnits"
          @input="handleInput"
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
    </div>

    <!-- Buttons -->
    <div
      class="bg-bw-100 flex items-center justify-center gap-[5px] rounded-b-[20px] px-[10px] py-[8px]"
    >
      <button
        class="btn h-fit min-h-fit rounded-[100px] border-none bg-txt-card-base px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-gray-500"
        @click="handleClearNumberPickers"
      >
        {{ $t('shuangmianDashboard.clearAll') }}
      </button>

      <!-- TODO: Add sendBet function -->
      <button
        class="btn btn-primary h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        @click="() => {}"
      >
        {{ $t('shuangmianDashboard.sendBets') }}
      </button>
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
