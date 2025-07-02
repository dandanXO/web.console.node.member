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
          'border-none': !selfPlayStore.taihaoBetAmount,
          'border-1 border-wave-blue bg-[#929292] bg-gradient-to-b from-white to-white text-txt-card-base':
            selfPlayStore.taihaoBetAmount,
        }"
        :value="selfPlayStore.taihaoBetAmount || undefined"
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
<style scoped lang="scss"></style>
