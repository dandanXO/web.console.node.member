<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'

import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore, useAuthStore } from '@/stores'
import ChipSelector from '../ChipSelector.vue'
import { ZodiacType, type ShuangmianSymbol } from '@/types'
const TEMP_CHIPS = [10, 100, 500]

const props = defineProps<{
  value?: number
  disabled?: boolean
  class?: string
  playType: ZodiacType | ShuangmianSymbol
}>()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)
const currentZodiac = ref<ZodiacType | ShuangmianSymbol>()
const gameStore = useGameStore()
const authStore = useAuthStore()
const { updateShengxiaoBet, incrementShengxiaoBet } = gameStore
const { shengxiaoBetsMap, maxBetUnits, minBetUnits } = storeToRefs(gameStore)

const betUnits = computed(() => (zodiac: ZodiacType | ShuangmianSymbol) => {
  const units = shengxiaoBetsMap.value.get(zodiac)
  return units !== 0 ? units : undefined
})

const handleInput = (e: Event) => {
  const value = +(e.target as HTMLInputElement).value
  updateShengxiaoBet({ zodiac: props.playType, units: value })
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
  currentZodiac.value = props.playType
}

const handleChipClick = (chip: number) => {
  incrementShengxiaoBet({ zodiac: props.playType, incrementUnits: chip })
}
</script>

<template>
  <div class="dropdown dropdown-top">
    <input
      class="input input-sm flex h-[20px] w-[60px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
      :class="`${value ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'} ${
        $props.class
      }`"
      type="number"
      ref="inputRef"
      :value="betUnits(playType)"
      @input="handleInput"
      @focus="handleInputFocus"
      :placeholder="authStore.isOddsMode ? '0' : '0.00'"
      @keydown="preventNonNumberKeyDown"
      :min="minBetUnits"
      :max="maxBetUnits"
      :step="minBetUnits"
      :disabled="disabled"
    />
    <ChipSelector
      :chips="TEMP_CHIPS"
      :inputRef="inputRef"
      :onChipClick="handleChipClick"
      v-model:isVisible="isChipSelectorVisible"
    />
  </div>
</template>
