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

const handleClearInput = () => {
  betStore.updateShuangmianBetsMap(props.symbol, 0)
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
      <label
        class="input flex h-[22px] w-[65px] min-w-[45px] items-center gap-[3px] rounded-[3px] px-[8px] py-[2px] focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base disabled:border-none disabled:bg-bw-300"
        :class="`${betUnits ? 'border-wave-blue bg-white text-txt-card-base' : 'bg-bw-100 text-txt-card-base'} ${!isSymbolEnabled ? 'border-none !bg-bw-100' : ''}`"
      >
        <input
          class="flex-1 border-none text-end text-[12px] outline-none placeholder:text-txt-card-base"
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
        <img
          v-show="betUnits"
          class="mr-[-6px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
          src="@/assets/images/modal-close-icon.svg"
          alt="close button"
          @click="handleClearInput"
        />
      </label>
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
