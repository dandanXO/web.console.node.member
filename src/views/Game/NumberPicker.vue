<script setup lang="ts">
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'

import { ballColorSets } from '@/utils/constants'
import { padLeadingZero } from '@/utils/numbers'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore } from '@/stores'
import ChipSelector from './ChipSelector.vue'

const TEMP_CHIPS = [10, 100, 500]

interface Props {
  number: number
}

const props = defineProps<Props>()

const inputRef = ref<HTMLInputElement>()
const dropdownRef = ref<HTMLElement | null>(null)
const isDropdownOpen = ref(false)

const gameStore = useGameStore()
const { updateNumberPickerBet, incrementNumberPickerBet, toggleSelectedNumber } = gameStore
const {
  numberPickerBetsMap,
  selectedNumbersSet,
  warningNumbersSet,
  maxBetCap,
  maxBetUnits,
  minBetUnits,
  isCashGame,
  playControlRenderOptionMap,
} = storeToRefs(gameStore)

const rewardRateObj = computed(
  () => playControlRenderOptionMap.value.get(padLeadingZero(props.number, 2))?.reward_rate,
)

const retainRateObj = computed(
  () => playControlRenderOptionMap.value.get(padLeadingZero(props.number, 2))?.retain_rate,
)

const rewardRate = computed<string>(() => {
  if (!rewardRateObj.value) return ''

  const base = new BigNumber(rewardRateObj.value.base)
  const change0 = new BigNumber(rewardRateObj.value.change0)
  const change1 = new BigNumber(rewardRateObj.value.change1)

  return base.plus(change0).plus(change1).toString()
})

const retainRate = computed<string>(() => {
  if (!retainRateObj.value) return ''

  const base = new BigNumber(retainRateObj.value.base)
  const change0 = new BigNumber(retainRateObj.value.change0)
  const change1 = new BigNumber(retainRateObj.value.change1)

  return base.plus(change0).plus(change1).toString()
})

const rateDisplayClasses = computed(() => {
  if ((isCashGame.value && !rewardRateObj.value) || (!isCashGame.value && !retainRateObj.value))
    return ''

  const change1 = new BigNumber(
    isCashGame.value ? rewardRateObj.value?.change1 || '0' : retainRateObj.value?.change1 || '0',
  )

  return change1.isZero()
    ? 'text-wave-blue'
    : change1.isPositive()
      ? 'text-wave-red'
      : 'text-wave-green'
})

const betUnits = computed(() => {
  const units = numberPickerBetsMap.value.get(props.number)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const isSelected = computed<boolean>(() => selectedNumbersSet.value.has(props.number))
const isLocked = computed<boolean>(
  () => !playControlRenderOptionMap.value.get(padLeadingZero(props.number, 2))?.enabled,
)
const isWarning = computed<boolean>(() => warningNumbersSet.value.has(props.number))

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
    return 'bg-txt-attention-disable'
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

const handleChipClick = (chip: number) => {
  incrementNumberPickerBet({
    number: props.number,
    incrementUnits: chip,
  })
}

const handleInputFocus = () => {
  isDropdownOpen.value = true
}

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as Node
  const isInputClicked = inputRef.value?.contains(target)
  const isDropdownClicked =
    dropdownRef.value instanceof HTMLElement && dropdownRef.value.contains(target)

  if (!isInputClicked && !isDropdownClicked) {
    isDropdownOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>
<template>
  <div
    class="flex min-h-[48px] items-center justify-start gap-3 border-b-[1px] border-r-[1px] border-[#ECECEC]"
    :class="`${containerBgColor}`"
  >
    <!-- 球號 -->
    <div
      class="flex cursor-pointer items-center justify-center self-stretch p-1 hover:bg-txt-attention-normal"
      :class="isLocked ? 'pointer-events-none' : ''"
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

    <!-- 本金 (信用版) or 賠率 (現金版) -->
    <div
      class="flex items-center justify-center p-1 text-[16px] font-[700]"
      :class="rateDisplayClasses"
    >
      {{ isCashGame ? rewardRate : retainRate }}
    </div>

    <div class="ml-auto flex flex-col items-end gap-1 p-1">
      <!-- 每注金額 -->
      <div v-show="!isCashGame" class="text-[12px] font-[400] text-txt-attention">
        {{ maxBetCap }}
      </div>

      <!-- 下注單位 -->
      <div class="flex items-center font-[500] text-[#666666]">
        <div class="dropdown dropdown-top">
          <input
            class="input input-sm mr-1 flex w-[65px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
            :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
            type="number"
            ref="inputRef"
            :value="betUnits"
            @input="handleInput"
            @focus="handleInputFocus"
            :placeholder="isCashGame ? '0' : '0.00'"
            @keydown="preventNonNumberKeyDown"
            :min="minBetUnits"
            :max="maxBetUnits"
            :step="minBetUnits"
            :disabled="isLocked"
          />
          <ChipSelector
            v-if="isDropdownOpen"
            :chips="TEMP_CHIPS"
            :onChipClick="handleChipClick"
            ref="dropdownRef"
          />
        </div>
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
