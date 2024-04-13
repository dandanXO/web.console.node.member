<script setup lang="ts">
import { computed } from 'vue'

import { ballColorSets } from '@/utils/constants'
import { getTwoDigitsNumString } from '@/utils/numbers'
import { useGameStore } from '@/stores'

interface Props {
  ballIndex: number
}

const { ballIndex } = defineProps<Props>()

const {
  totalBetUnitsIndexMap,
  retainRateInfoIndexMap,
  selectedBallIndexesSet,
  lockedBallIndexesSet,
  warningBallIndexesSet,
  maxBetCap,
  maxBetUnits,
  minBetUnits,
  isCashGame,
  updateSingleBallBetUnits,
  toggleSelectedBallIndex,
} = useGameStore()

const betUnits = computed(() => {
  const units = totalBetUnitsIndexMap.get(ballIndex)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})
const retainRateInfo = computed(
  () => retainRateInfoIndexMap.get(ballIndex) || { rate: 72.4, isModified: false },
)
const isSelected = computed(() => selectedBallIndexesSet.has(ballIndex))
const isLocked = computed(() => lockedBallIndexesSet.has(ballIndex))
const isWarning = computed(() => warningBallIndexesSet.has(ballIndex))

// TODO: onBlur event callback for input tag formatting, remove later if not in use
const formatUnits = () => {
  if (!betUnits.value) return

  // Enforce max units
  if (betUnits.value > maxBetUnits) {
    updateSingleBallBetUnits({
      ballIndex,
      units: maxBetUnits,
    })
  }
  // Enforce min units
  else if (betUnits.value < minBetUnits) {
    updateSingleBallBetUnits({
      ballIndex,
      units: minBetUnits,
    })
  }
  // Enforce min increment step
  else if (betUnits.value % minBetUnits !== 0) {
    const times = Math.floor(betUnits.value / minBetUnits)
    updateSingleBallBetUnits({
      ballIndex,
      units: minBetUnits * times,
    })
  }
}

// Map to Tailwind theme colors
const ballColor = computed<string>(() => {
  if (ballColorSets.red.has(ballIndex)) {
    return 'txt-attention'
  } else if (ballColorSets.blue.has(ballIndex)) {
    return 'wave-blue'
  } else {
    return 'wave-green'
  }
})

const containerBgColor = computed(() => {
  if (isLocked.value) {
    return 'bg-[#A2A2A2]'
  } else if (isSelected.value) {
    return 'bg-txt-attention-light'
  } else {
    return 'bg-white'
  }
})

const handleInput = (e: Event) => {
  updateSingleBallBetUnits({
    ballIndex,
    units: +(e.target as HTMLInputElement).value,
  })
}

const handleKeyDown = (e: KeyboardEvent) => {
  if (['e', 'E', '+', '-'].includes(e.key)) {
    e.preventDefault()
  }
}
</script>
<template>
  <div class="flex min-h-[48px] items-center justify-start gap-3" :class="`${containerBgColor}`">
    <!-- 球號 -->
    <div
      class="flex cursor-pointer items-center justify-center self-stretch p-1 hover:bg-txt-attention-normal"
      @click="toggleSelectedBallIndex(ballIndex)"
    >
      <div
        class="relative flex h-[32px] w-[32px] items-center justify-center rounded-full text-[20px] font-[700]"
        :class="`bg-${ballColor}`"
      >
        {{ getTwoDigitsNumString(ballIndex) }}

        <div
          v-show="isWarning"
          class="absolute right-[-10px] top-[-10px] flex h-[15px] w-[15px] items-center justify-center"
        >
          <img class="h-full w-full" src="/src/assets/images/warning-icon.svg" alt="Warning" />
        </div>
      </div>
    </div>

    <!-- 本金 -->
    <div
      class="flex items-center justify-center p-1 text-[16px] font-[700]"
      :class="retainRateInfo.isModified ? `text-txt-attention` : `text-wave-blue`"
    >
      {{ retainRateInfo.rate }}
    </div>

    <div class="ml-auto flex flex-col items-end gap-1 p-1">
      <!-- 每注金額 -->
      <div class="text-[12px] font-[400] text-txt-attention">{{ maxBetCap }}</div>

      <!-- 下注單位 -->
      <div class="flex items-center font-[500] text-[#66666680]">
        <input
          class="input input-sm mr-1 flex w-[65px] min-w-[45px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none"
          :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
          type="number"
          :value="betUnits"
          @input="handleInput"
          placeholder="0.00"
          @keydown="handleKeyDown"
          :min="minBetUnits"
          :max="maxBetUnits"
          :step="minBetUnits"
        />
        {{ isCashGame ? $t('ballPicker.cashGameUnit') : $t('ballPicker.creditGameUnit') }}
      </div>
    </div>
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
  -moz-appearance: textfield; /* For Firefox */
}
</style>
