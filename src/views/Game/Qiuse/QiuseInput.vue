<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'
import { useGameStore } from '@/stores'
import { QiuseTypes, QiuseColors } from '@/types'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '@/views/Game/ChipSelector.vue'

interface Props {
  color: string
  betItem: {
    label: string
    placeholder: string
    oddsObject: {
      odds: string
      changeBn: BigNumber
    }
    betType: QiuseTypes
  }
}

const props = defineProps<Props>()

const TEMP_CHIPS = [10, 100, 500]

const gameStore = useGameStore()
const { updateQiuseBet, incrementQiuseBet } = gameStore
const { qiuseBetsMap, maxBetUnits, minBetUnits, isOddsGame } = storeToRefs(gameStore)
const currentBetType = ref<QiuseTypes>(QiuseTypes.single)
const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const isSymbolEnabled = computed<boolean>(
  () => false, // TODO: 先預設為 false, 後續需改為根據 qiuseStepPlayData 判斷 (SL-541)
)

const betUnits = computed(() => (betType: QiuseTypes) => {
  const units = qiuseBetsMap.value.get(`${props.color}-${betType}`)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const handleInput = (e: Event, betType: QiuseTypes) => {
  updateQiuseBet({
    color: props.color as QiuseColors,
    betType,
    units: +(e.target as HTMLInputElement).value,
  })
}

const handleInputFocus = (betType: QiuseTypes) => {
  currentBetType.value = betType
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  incrementQiuseBet({
    color: props.color as QiuseColors,
    betType: currentBetType.value,
    incrementUnits: chip,
  })
}
</script>

<template>
  <div class="dropdown dropdown-top">
    <input
      @input="(e) => handleInput(e, betItem.betType)"
      @focus="() => handleInputFocus(betItem.betType)"
      @keydown="preventNonNumberKeyDown"
      :value="betUnits(betItem.betType)"
      :placeholder="isOddsGame ? '0' : '0.00'"
      :min="minBetUnits"
      :max="maxBetUnits"
      :step="minBetUnits"
      :disabled="isSymbolEnabled"
      :class="`${betUnits(betItem.betType) ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
      type="number"
      ref="inputRef"
      class="input input-sm mr-2.5 flex h-[23px] w-[192px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:bg-bw-600 focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
    />
    <ChipSelector
      :chips="TEMP_CHIPS"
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
