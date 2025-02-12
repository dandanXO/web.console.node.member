<script setup lang="ts">
import { computed, ref } from 'vue'
import { useGameStore } from '@/stores'
import type { TiandipengBetCountType } from '@/types'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '../ChipSelector.vue'

const props = defineProps<{ play: TiandipengBetCountType }>()

const gameStore = useGameStore()
const { tiandipengAmountBetsMap, updateTiandipengBetAmount, incrementTiandipengBetAmount } =
  gameStore

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const CHIP_AMOUNTS = [1, 10, 100, 500, 1000]

const betAmount = computed(() => {
  const amount = tiandipengAmountBetsMap.get(props.play)
  return amount !== 0 ? amount : undefined
})

const handleInput = (e: Event) => {
  const amount = +(e.target as HTMLInputElement).value
  updateTiandipengBetAmount({ play: props.play, amount })
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  incrementTiandipengBetAmount({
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
      class="focus:border-1 input h-6 w-[68px] rounded-[3px] border-none bg-bw-200 pr-6 text-end text-[12px] text-txt-placeholder focus:border-none focus:outline-none focus:placeholder:text-transparent"
      :value="betAmount"
      :placeholder="gameStore.isOddsGame ? '0' : '0.00'"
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
