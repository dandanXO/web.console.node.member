<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore, useDuoxuanPlayStore, useBetStore } from '@/stores'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { DUOXUAN_MIN_NUMS, DUOXUAN_DUOZU_NUMS } from '@/utils/constants'
import ChipSelector from '../ChipSelector.vue'

const selfPlayStore = useDuoxuanPlayStore()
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
    return selfPlayStore.selectedNumbersSet.size < DUOXUAN_MIN_NUMS[selfPlayStore.currentDuoxuanId]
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

const handleClearInput = () => {
  betStore.updateDuoxuanBetsMap({ play: selfPlayStore.currentDuoxuanId, amount: 0 })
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
          'pointer-events-none': isDisabled,
          'bg-bw-200 text-txt-card-base': !betAmount,
          'border-wave-blue bg-white text-txt-card-base': betAmount,
        }"
      >
        <input
          ref="inputRef"
          type="number"
          class="flex-1 border-none text-end text-[12px] text-txt-card-base outline-none placeholder:text-txt-card-base"
          :value="betAmount"
          :placeholder="authStore.isOddsMode ? '0' : '0.00'"
          @input="handleInput"
          @keydown="preventNonNumberKeyDown"
          @focus="handleInputFocus"
        />
        <img
          v-show="betAmount"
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
