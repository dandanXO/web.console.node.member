<script setup lang="ts">
import { computed, ref } from 'vue'
import { useGameStore, useAuthStore, useDuoxuanPlayStore, useBetStore } from '@/stores'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { DUOXUAN_MIN_NUMS, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import ChipSelector from '../ChipSelector.vue'

const selfPlayStore = useDuoxuanPlayStore()
const gameStore = useGameStore()
const authStore = useAuthStore()
const betStore = useBetStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const betAmount = computed(() => {
  const amount = betStore.duoxuanBetsMap.get(selfPlayStore.currentDuoxuanId)
  return amount !== 0 ? amount : undefined
})

const isDisabled = computed(() => {
  if (selfPlayStore.isDuoxuanFuxuan) {
    return gameStore.selectedNumbersSet.size < DUOXUAN_MIN_NUMS[selfPlayStore.currentDuoxuanId]
  }

  if (selfPlayStore.isDuoxuanDuozu) {
    const douzuSetNum = DUOXUAN_DUOZU_NUMS[selfPlayStore.currentDuoxuanId]
    return selfPlayStore.duozuSelectedSets.filter((set) => set.length === douzuSetNum).length === 0
  }

  return true
})

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  betStore.updateDuoxuanBetsMap({ play: selfPlayStore.currentDuoxuanId, amount })
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  betStore.incrementDuoxuanBetsMap({
    play: selfPlayStore.currentDuoxuanId,
    incrementAmount: chip,
  })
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
        class="focus:border-1 input h-6 w-[168px] rounded-[3px] bg-bw-200 pr-6 text-end text-[12px] text-txt-card-base focus:outline-none focus:placeholder:text-transparent disabled:bg-bw-300"
        :class="{
          'pointer-events-none': isDisabled,
          'border-none': !betAmount,
          ' border-wave-blue bg-[#929292] bg-gradient-to-b from-white to-white text-txt-card-base':
            betAmount,
        }"
        :value="betAmount"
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
