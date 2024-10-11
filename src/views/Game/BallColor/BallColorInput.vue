<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores'
import { BallColorBetType, BallColorType } from '@/types'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '@/views/Game/ChipSelector.vue'

const props = defineProps({
  ballIndex: {
    type: Number,
    required: true,
  },
  ballColor: {
    type: String as () => BallColorType,
    required: true,
  },
  betItem: {
    type: Object as () => {
      label: string
      placeholder: string
      odds: string
      betType: BallColorBetType
    },
    required: true,
  },
})

const TEMP_CHIPS = [10, 100, 500]

const gameStore = useGameStore()

const chipSelectorRef = ref<InstanceType<typeof ChipSelector>>()
const currentBetType = ref<BallColorBetType>(BallColorBetType.single)
const { updateBallColorBet, incrementBallColorBet } = gameStore
const { ballColorBetsMap, maxBetUnits, minBetUnits, isOddsGame } = storeToRefs(gameStore)
const inputRef = ref<HTMLInputElement>()

const isLocked = computed<boolean>(
  () => false, // TODO: 先預設為 false, 後續需改為根據 playControlRenderOptionMap 判斷
)

const betUnits = computed(() => (betType: BallColorBetType) => {
  const units = ballColorBetsMap.value.get(`${props.ballColor}-${props.ballIndex}-${betType}`)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const handleInput = (e: Event, betType: BallColorBetType) => {
  updateBallColorBet({
    ballColor: props.ballColor,
    ballIndex: props.ballIndex,
    betType,
    units: +(e.target as HTMLInputElement).value,
  })
}

const handleInputFocus = (betType: BallColorBetType) => {
  currentBetType.value = betType
  chipSelectorRef.value?.open()
}

const handleChipClick = (chip: number) => {
  incrementBallColorBet({
    ballColor: props.ballColor,
    ballIndex: props.ballIndex,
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
      :disabled="isLocked"
      :class="`${betUnits(betItem.betType) ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
      type="number"
      ref="inputRef"
      class="input input-sm mr-2.5 flex w-[192px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:bg-bw-600 focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
    />
    <ChipSelector
      :chips="TEMP_CHIPS"
      :inputRef="inputRef"
      :onChipClick="handleChipClick"
      ref="chipSelectorRef"
    />
  </div>
</template>
