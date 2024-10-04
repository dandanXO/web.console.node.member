<script setup lang="ts">
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'

import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore } from '@/stores'
import { useChipSelector } from '@/composables/useChipSelector'
import ChipSelector from '@/views/Game/ChipSelector.vue'
import { BallColorType, BallColorBetType } from '@/types'

const TEMP_CHIPS = [10, 100, 500]

const props = defineProps({
  ballColor: {
    type: String as () => BallColorType,
    required: true,
  },
  ballIndex: {
    type: Number,
    required: true,
  },
})

const inputRef = ref<HTMLInputElement>()
const chipSelectorRef = ref<HTMLElement | null>(null)
const currentBetType = ref<BallColorBetType>(BallColorBetType.single)

const { t } = useI18n()
const gameStore = useGameStore()
const { updateBallColorBet, incrementBallColorBet } = gameStore
const { ballColorBetsMap, maxBetUnits, minBetUnits, isOddsGame } = storeToRefs(gameStore)
const { isSelectorOpen, showChipSelector, handleChipClick } = useChipSelector(
  inputRef,
  chipSelectorRef,
  (chip: number) => {
    incrementBallColorBet({
      ballColor: props.ballColor,
      ballIndex: props.ballIndex,
      betType: currentBetType.value,
      incrementUnits: chip,
    })
  },
)

const isLocked = computed<boolean>(
  () => false, // TODO: 先預設為 false, 後續需改為根據 playControlRenderOptionMap 判斷
)

const betUnits = computed(() => (betType: BallColorBetType) => {
  const units = ballColorBetsMap.value.get(`${props.ballColor}-${props.ballIndex}-${betType}`)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const boxClass = computed(() => `border-wave-${props.ballColor} bg-wave-light-${props.ballColor}`)

const textColorClass = computed(() => `text-wave-${props.ballColor}`)

const ballColorText = computed(() => t(`ballColor.${props.ballColor}`))

const groups: Array<
  Array<{ label: string; placeholder: string; odds: string; betType: BallColorBetType }>
> = [
  [{ label: '', placeholder: '0', odds: '5.2', betType: BallColorBetType.single }],
  [
    { label: t('ballColor.big'), placeholder: '0', odds: '5.2', betType: BallColorBetType.big },
    { label: t('ballColor.small'), placeholder: '0', odds: '6.7', betType: BallColorBetType.small },
  ],
  [
    { label: t('ballColor.odd'), placeholder: '0', odds: '5.9', betType: BallColorBetType.odd },
    { label: t('ballColor.even'), placeholder: '0', odds: '5.9', betType: BallColorBetType.even },
  ],
  [
    {
      label: t('ballColor.bigOdd'),
      placeholder: '0',
      odds: '9.5',
      betType: BallColorBetType.bigOdd,
    },
    {
      label: t('ballColor.bigEven'),
      placeholder: '0',
      odds: '11.8',
      betType: BallColorBetType.bigEven,
    },
    {
      label: t('ballColor.smallOdd'),
      placeholder: '0',
      odds: '15.8',
      betType: BallColorBetType.smallOdd,
    },
    {
      label: t('ballColor.smallEven'),
      placeholder: '0',
      odds: '11.8',
      betType: BallColorBetType.smallEven,
    },
  ],
]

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
  showChipSelector()
}
</script>

<template>
  <div
    class="flex w-[355px] flex-col rounded-lg border bg-base-100 px-2.5 py-2.5"
    :class="boxClass"
  >
    <template v-for="(group, groupIndex) in groups">
      <div
        v-for="(betItem, betIndex) in group"
        :key="`${betItem.label}-${betIndex}`"
        class="flex items-center justify-between px-2.5 py-2.5"
      >
        <span class="min-w-[56px]" :class="textColorClass">
          {{ ballColorText }}{{ betItem.label }}
        </span>
        <div class="flex items-center font-[500] text-[#666666]">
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
              class="focus:bg-bw-600 input input-sm mr-2.5 flex w-[192px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
            />
            <ChipSelector
              v-if="isSelectorOpen"
              :chips="TEMP_CHIPS"
              :onChipClick="handleChipClick"
              ref="chipSelectorRef"
            />
          </div>
        </div>
        <div class="w-[45px] text-right font-bold text-txt-card-base">{{ betItem.odds }}</div>
      </div>
      <hr v-if="groupIndex !== groups.length - 1" :key="groupIndex" class="my-2 border-gray-300" />
    </template>
  </div>
</template>

<style scopedlang="scss">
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
  -moz-appearance: textfield; /* For Firefox */
}
</style>
