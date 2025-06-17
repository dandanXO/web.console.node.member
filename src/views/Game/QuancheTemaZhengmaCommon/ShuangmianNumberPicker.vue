<script setup lang="ts">
import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'

import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useAuthStore, useBetStore, useGameStore, useQuancheTemaZhengmaPlayStore } from '@/stores'
import type { ShuangmianSymbol } from '@/types/play'

import ChipSelector from '../ChipSelector.vue'

const TEMP_CHIPS = [10, 100, 500]

interface Props {
  titleColor: string
  titleText: string
  symbol: ShuangmianSymbol
  isZhengma?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isZhengma: false,
})
const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const gameStore = useGameStore()
const authStore = useAuthStore()
const betStore = useBetStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const betUnits = computed(() => {
  const units = betStore.shuangmianBetsMap.get(props.symbol)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const isSymbolEnabled = computed<boolean>(() => {
  return !!selfPlayStore.shuangMianPlayStepMap[props.symbol]?.enabled
})

const containerBgColor = computed(() => {
  if (!isSymbolEnabled.value) {
    return 'bg-txt-attention-disable pointer-events-none'
  } else {
    return 'bg-white'
  }
})

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleInput = (e: Event) => {
  betStore.updateShuangmianBetsMap(props.symbol, +(e.target as HTMLInputElement).value)
}

const handleChipClick = (chip: number) => {
  const currentUnits = betStore.shuangmianBetsMap.get(props.symbol)
  const newUnits = new BigNumber(currentUnits || 0).plus(chip).toNumber()
  betStore.updateShuangmianBetsMap(props.symbol, newUnits)
}

const rateDisplayClasses = computed(() => {
  const changeBn = selfPlayStore.getShuangmianChangeRate(props.symbol)

  if (changeBn.isZero()) {
    return 'text-wave-blue'
  }

  return changeBn.isPositive() ? 'text-wave-green' : 'text-wave-red'
})
</script>
<template>
  <div
    class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]"
    :class="`${containerBgColor}`"
  >
    <div
      class="flex items-center justify-center text-nowrap pl-[10px] text-[12px] font-[700]"
      :class="`text-${titleColor}`"
    >
      {{ titleText }}
    </div>

    <div class="dropdown dropdown-top">
      <input
        class="input input-sm mr-1 flex w-[65px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
        :class="`${betUnits ? 'border-wave-blue bg-[#929292] bg-gradient-to-b from-white to-white text-txt-card-base' : 'bg-bw-200 text-txt-card-base'}`"
        type="number"
        ref="inputRef"
        :value="betUnits"
        @input="handleInput"
        @focus="handleInputFocus"
        :placeholder="authStore.isOddsMode ? '0' : '0.00'"
        @keydown="preventNonNumberKeyDown"
        :min="gameStore.minBetUnits"
        :max="gameStore.maxBetUnits"
        :step="gameStore.minBetUnits"
        :disabled="!isSymbolEnabled"
      />
      <ChipSelector
        :chips="TEMP_CHIPS"
        :inputRef="inputRef"
        :onChipClick="handleChipClick"
        v-model:isVisible="isChipSelectorVisible"
      />
    </div>

    <div
      class="flex items-center justify-center text-[16px] font-[700] text-txt-base"
      :class="`${rateDisplayClasses}`"
    >
      {{ selfPlayStore.getShuangmianRateDisplay(symbol) }}
    </div>
  </div>
</template>
<style scoped lang="scss"></style>
