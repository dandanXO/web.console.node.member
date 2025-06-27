<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore, useBetStore, useTaihaoPlayStore } from '@/stores'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '../ChipSelector.vue'

const authStore = useAuthStore()
const betStore = useBetStore()
const selfPlayStore = useTaihaoPlayStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  selfPlayStore.updateTaihaoBetAmount(amount)

  for (const number of selfPlayStore.selectedNumbersSet) {
    betStore.updateDanmaBetsMap(number.toString(), amount)
  }
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  selfPlayStore.updateTaihaoBetAmount(selfPlayStore.taihaoBetAmount + chip)

  for (const number of selfPlayStore.selectedNumbersSet) {
    betStore.updateDanmaBetsMap(number.toString(), selfPlayStore.taihaoBetAmount)
  }
}

const handleClearInput = () => {
  selfPlayStore.updateTaihaoBetAmount(0)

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
        class="input flex h-6 w-[168px] items-center gap-[3px] rounded-[3px] pr-6 focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base disabled:bg-bw-300"
        :class="{
          'bg-bw-200 text-txt-card-base': !selfPlayStore.taihaoBetAmount,
          'border-wave-blue bg-white text-txt-card-base': selfPlayStore.taihaoBetAmount,
        }"
      >
        <input
          ref="inputRef"
          type="number"
          class="flex-1 border-none text-end text-[12px] outline-none placeholder:text-txt-card-base"
          :value="selfPlayStore.taihaoBetAmount || undefined"
          :placeholder="authStore.isOddsMode ? '0' : '0.00'"
          @input="handleInput"
          @keydown="preventNonNumberKeyDown"
          @focus="handleInputFocus"
        />
        <img
          v-show="selfPlayStore.taihaoBetAmount"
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
<style scoped lang="scss"></style>
