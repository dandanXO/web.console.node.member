<script setup lang="ts">
import { computed, ref } from 'vue'
import { useGameStore } from '@/stores'
import type { XingpengPlayType } from '@/types'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useChipSelector } from '@/composables/useChipSelector'
import ChipSelector from '../ChipSelector.vue'

interface XingpengBetAmountInput {
  play: XingpengPlayType
}

const props = defineProps<XingpengBetAmountInput>()

const gameStore = useGameStore()
const { xingpengAmountBetsMap, updateXingpengBetAmount, incrementXingpengBetAmount } = gameStore

const inputRef = ref<HTMLInputElement>()
const chipSelectorRef = ref<HTMLElement | null>(null)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const { isSelectorOpen, showChipSelector, handleChipClick } = useChipSelector(
  inputRef,
  chipSelectorRef,
  (chip: number) => {
    incrementXingpengBetAmount({
      play: props.play,
      incrementAmount: chip,
    })
  },
)

const betAmount = computed(() => {
  const amount = xingpengAmountBetsMap.get(props.play)
  return amount !== 0 ? amount : undefined
})

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  console.log(amount)
  updateXingpengBetAmount({ play: props.play, amount })
}
</script>

<template>
  <div class="relative">
    <input
      ref="inputRef"
      type="number"
      class="focus:border-1 input h-6 w-[68px] rounded-[3px] border-none bg-bw-200 pr-6 text-end text-[12px] text-txt-placeholder focus:border-none focus:outline-none focus:placeholder:text-transparent"
      :value="betAmount"
      :placeholder="gameStore.isOddsGame ? '0' : '0.00'"
      @input="handleInput"
      @keydown="preventNonNumberKeyDown"
      @focus="showChipSelector"
    />
    <ChipSelector
      ref="chipSelectorRef"
      class="absolute -top-1 right-0 -translate-y-full"
      v-show="isSelectorOpen"
      :chips="CHIP_AMOUNTS"
      :onChipClick="handleChipClick"
    />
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
  appearance: textfield; /* For Firefox */
  -moz-appearance: textfield; /* For older versions of Firefox */
}
</style>
