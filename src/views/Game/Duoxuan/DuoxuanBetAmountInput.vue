<script setup lang="ts">
import { computed, ref } from 'vue'
import { useGameStore, useAuthStore, useDuoxuanPlayStore } from '@/stores'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { DUOXUAN_MIN_NUMS } from '@/utils/constants'
import ChipSelector from '../ChipSelector.vue'

const selfPlayStore = useDuoxuanPlayStore()
const gameStore = useGameStore()
const authStore = useAuthStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const betAmount = computed(() => {
  const amount = gameStore.duoxuanAmountBetsMap.get(selfPlayStore.currentDuoxuanId)
  return amount !== 0 ? amount : undefined
})

const isDisabled = computed(
  () => gameStore.selectedNumbersSet.size < DUOXUAN_MIN_NUMS[selfPlayStore.currentDuoxuanId],
)

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  gameStore.updateDuoxuanBetAmount({ play: selfPlayStore.currentDuoxuanId, amount })
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  gameStore.incrementDuoxuanBetAmount({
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
        class="focus:border-1 input h-6 w-[168px] rounded-[3px] border-none bg-bw-200 pr-6 text-end text-[12px] text-txt-placeholder focus:border-none focus:outline-none focus:placeholder:text-transparent"
        :class="{ 'pointer-events-none': isDisabled }"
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
