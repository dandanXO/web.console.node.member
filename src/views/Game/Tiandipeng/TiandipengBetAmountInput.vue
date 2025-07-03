<script setup lang="ts">
import { computed, ref } from 'vue'
import { useAuthStore, useBetStore } from '@/stores'
import type { TiandipengBetCountType } from '@/types'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '../ChipSelector.vue'

const props = defineProps<{ play: TiandipengBetCountType }>()

const authStore = useAuthStore()
const betStore = useBetStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const betAmount = computed(() => {
  const amount = betStore.tiandipengBetsMap.get(props.play)
  return amount !== 0 ? amount : undefined
})

const isDisabled = computed(() => !betStore.activeTiandipengBetCounts[props.play])

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  betStore.updateTiandipengBetsMap({ play: props.play, amount })
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  betStore.incrementTiandipengBetsMap({
    play: props.play,
    incrementAmount: chip,
  })
}
</script>

<template>
  <div class="relative">
    <input
      ref="inputRef"
      type="number"
      class="focus:border-1 input h-6 w-[68px] rounded-[3px] bg-bw-200 pr-6 text-end text-[12px] text-txt-card-base focus:outline-none focus:placeholder:text-transparent disabled:bg-bw-300"
      :class="{
        'pointer-events-none': isDisabled,
        'border-none': !betAmount,
        'border-wave-blue bg-[#929292] bg-gradient-to-b from-white to-white text-txt-card-base':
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
</template>
<style scoped lang="scss"></style>
