<script setup lang="ts">
import { computed, watch } from 'vue'
import { useField } from 'vee-validate'
import { number } from 'yup'

import { ballColorSets } from '@/utils/constants'
import { getTwoDigitsNumString } from '@/utils/numbers'
import { useGameStore } from '@/stores'

interface Props {
  ballIndex: number
  defaultBetUnits?: number
}

const { ballIndex, defaultBetUnits } = defineProps<Props>()

const {
  retainRateInfoIndexMap,
  selectedBallIndexesSet,
  lockedBallIndexesSet,
  warningBallIndexesSet,
  cashPerUnit,
  maxBetUnits,
  minBetUnits,
  isCashGame,
  updateSingleBallBetUnits,
  toggleSelectedBallIndex,
} = useGameStore()

const retainRateInfo = computed(
  () => retainRateInfoIndexMap.get(ballIndex) || { rate: 72.4, isModified: false },
)
const isSelected = computed(() => selectedBallIndexesSet.has(ballIndex))
const isLocked = computed(() => lockedBallIndexesSet.has(ballIndex))
const isWarning = computed(() => warningBallIndexesSet.has(ballIndex))

const { value: betUnits } = useField<number>('betUnits', number().required(), {
  initialValue: defaultBetUnits,
})

// TODO: onBlur event callback for input tag formatting, remove later if not in use
const formatUnits = () => {
  // Enforce max units
  if (betUnits.value > maxBetUnits) {
    betUnits.value = maxBetUnits
  }
  // Enforce min units
  else if (betUnits.value < minBetUnits) {
    betUnits.value = minBetUnits
  }
  // Enforce min increment step
  else if (betUnits.value % minBetUnits !== 0) {
    const times = Math.floor(betUnits.value / minBetUnits)
    betUnits.value = minBetUnits * times
  }
}

watch(betUnits, (newBetUnits) => {
  updateSingleBallBetUnits({
    units: newBetUnits,
    ballIndex,
  })
})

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

const handleKeyDown = (e: KeyboardEvent) => {
  if (['e', 'E', '+', '-'].includes(e.key)) {
    e.preventDefault()
  }
}
</script>
<template>
  <div class="flex min-h-[48px] items-center justify-start gap-3" :class="`${containerBgColor}`">
    <!-- 球號 -->
    <!-- TODO: hover bg TBD  -->
    <div
      class="flex cursor-pointer items-center justify-center self-stretch p-1 hover:bg-blue-500"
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
      <div class="text-txt-attention text-[12px] font-[400]">{{ cashPerUnit }}</div>

      <!-- 下注單位 -->
      <div class="flex items-center font-[500] text-[#66666680]">
        <input
          class="input mr-1 flex w-[65px] min-w-[45px] py-[2px] pr-[28px] text-end text-[12px] focus:border-none focus:outline-none"
          :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
          type="number"
          v-model="betUnits"
          placeholder="0.00"
          @keydown="handleKeyDown"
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
