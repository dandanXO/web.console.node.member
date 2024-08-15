<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'

import { ballColorSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore } from '@/stores'

/**
 * TODO: Data needed from props
 * Index = 球號 number
 * retainRateInfo (rate: number, isModified: boolean)
 * maxBetCap of specific number
 * isLocked
 * isWarning
 */
interface Props {
  number: number
}

const props = defineProps<Props>()

const inputRef = ref<HTMLInputElement>()

const gameStore = useGameStore()
const { updateNumberPickerBet, toggleSelectedNumber } = gameStore
const {
  numberPickerBetsMap,
  retainRateInfoIndexMap,
  selectedNumbersSet,
  lockedNumbersSet,
  warningNumbersSet,
  maxBetCap,
  maxBetUnits,
  minBetUnits,
  isCashGame,
} = storeToRefs(gameStore)

const betUnits = computed(() => {
  const units = numberPickerBetsMap.value.get(props.number)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

// TODO: Data from WS format
const retainRateInfo = computed(
  () => retainRateInfoIndexMap.value.get(props.number) || { rate: 72.4, isModified: false },
)
// TODO: Data from WS format
const oddsInfo = computed(() => ({ rate: 7.98, isModified: false }))
const isSelected = computed(() => selectedNumbersSet.value.has(props.number))
const isLocked = computed(() => lockedNumbersSet.value.has(props.number))
const isWarning = computed(() => warningNumbersSet.value.has(props.number))

// TODO: onBlur event callback for input tag formatting, remove later if not in use
const formatUnits = () => {
  if (!betUnits.value) return

  // Enforce max units
  if (betUnits.value > maxBetUnits.value) {
    updateNumberPickerBet({
      number: props.number,
      units: maxBetUnits.value,
    })
  }
  // Enforce min units
  else if (betUnits.value < minBetUnits.value) {
    updateNumberPickerBet({
      number: props.number,
      units: minBetUnits.value,
    })
  }
  // Enforce min increment step
  else if (betUnits.value % minBetUnits.value !== 0) {
    const times = Math.floor(betUnits.value / minBetUnits.value)
    updateNumberPickerBet({
      number: props.number,
      units: minBetUnits.value * times,
    })
  }
}

const ballColor = computed<string>(() => {
  if (ballColorSets.red.has(props.number)) {
    return 'wave-red'
  } else if (ballColorSets.blue.has(props.number)) {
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

const handleToggleNumber = (idx: number) => {
  toggleSelectedNumber(idx)

  // Auto focus on selection
  if (isSelected.value) {
    inputRef.value?.focus()
  }
}

const handleInput = (e: Event) => {
  updateNumberPickerBet({
    number: props.number,
    units: +(e.target as HTMLInputElement).value,
  })
}
</script>
<template>
  <div
    class="flex min-h-[48px] items-center justify-start gap-3 border-b-[1px] border-r-[1px] border-[#ECECEC]"
    :class="`${containerBgColor}`"
  >
    <!-- 球號 -->
    <div
      class="flex cursor-pointer items-center justify-center self-stretch p-1 hover:bg-txt-attention-normal"
      @click="handleToggleNumber(number)"
    >
      <div
        class="relative flex h-[32px] w-[32px] items-center justify-center rounded-full text-[20px] font-[700]"
        :class="`bg-${ballColor}`"
      >
        {{ padLeadingZero(number, 2) }}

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
      :class="
        isCashGame
          ? oddsInfo.isModified
            ? `text-txt-attention`
            : `text-wave-blue`
          : retainRateInfo.isModified
            ? `text-txt-attention`
            : `text-wave-blue`
      "
    >
      <template v-if="isCashGame">
        {{ oddsInfo.rate }}
      </template>
      <template v-else>
        {{ retainRateInfo.rate }}
      </template>
    </div>

    <div class="ml-auto flex flex-col items-end gap-1 p-1">
      <!-- 每注金額 -->
      <div v-show="!isCashGame" class="text-[12px] font-[400] text-txt-attention">
        {{ maxBetCap }}
      </div>

      <!-- 下注單位 -->
      <div class="flex items-center font-[500] text-[#666666]">
        <input
          class="input input-sm mr-1 flex w-[65px] min-w-[45px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
          :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
          type="number"
          ref="inputRef"
          :value="betUnits"
          @input="handleInput"
          :placeholder="isCashGame ? '0' : '0.00'"
          @keydown="preventNonNumberKeyDown"
          :min="minBetUnits"
          :max="maxBetUnits"
          :step="minBetUnits"
        />
        <template v-if="!isCashGame">
          {{ $t('numberPicker.creditGameUnit') }}
        </template>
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
