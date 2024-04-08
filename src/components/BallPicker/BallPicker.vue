<script setup lang="ts">
import { computed, ref, watch } from 'vue'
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

const { updateSingleBallBetUnits } = useGameStore()

const retainRate = ref(72.4) // TODO: From socket for individual ball number (from store)
const isRetainRateUpdated = ref(false) // TODO: From socket for individual ball number (from store)
const maxBetCap = ref(2400000) // TODO: From socket for individual ball number (from store)
const maxBetUnits = ref(10) // TODO: (from ws in store)
const minBetUnits = ref(0.01) // TODO: (from ws in store)
const isCashGame = ref(false) // TODO: 信用版/現金版 flag (from store)

const { value: betUnits } = useField<number>('betUnits', number().required(), {
  initialValue: defaultBetUnits,
})

// TODO: onBlur event callback for input tag formatting, remove later if not in use
const formatUnits = () => {
  // Enforce max units
  if (betUnits.value > maxBetUnits.value) {
    betUnits.value = maxBetUnits.value
  }
  // Enforce min units
  else if (betUnits.value < minBetUnits.value) {
    betUnits.value = minBetUnits.value
  }
  // Enforce min increment step
  else if (betUnits.value % minBetUnits.value !== 0) {
    const times = Math.floor(betUnits.value / minBetUnits.value)
    betUnits.value = minBetUnits.value * times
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

const handleKeyDown = (e: KeyboardEvent) => {
  if (['e', 'E', '+', '-'].includes(e.key)) {
    e.preventDefault()
  }
}
</script>
<template>
  <!-- TODO: warning icon -->
  <!-- TODO: Selected bg -->
  <!-- TODO: Locked bg -->
  <div class="flex items-center justify-start gap-3 bg-white p-1">
    <!-- 球號 -->
    <div
      class="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[20px] font-[700]"
      :class="`bg-${ballColor}`"
    >
      {{ getTwoDigitsNumString(ballIndex) }}
    </div>

    <!-- 本金 -->
    <div
      class="text-[16px] font-[700]"
      :class="isRetainRateUpdated ? `text-txt-attention` : `text-wave-blue`"
    >
      {{ retainRate }}
    </div>

    <div class="ml-auto flex flex-col items-end gap-1">
      <!-- 下注上限 -->
      <div class="text-txt-attention text-[12px] font-[400]">{{ maxBetCap }}</div>

      <!-- 車數 (單位) -->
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
