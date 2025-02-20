<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'

import { useGameStore } from '@/stores'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '../ChipSelector.vue'

interface Props {
  number: number
}

const props = defineProps<Props>()

const TEMP_CHIPS = [10, 100, 500]

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)
const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const gameStore = useGameStore()
const {
  updateNumberPickerBet,
  incrementNumberPickerBet,
  toggleSelectedNumber,
  addSelectedNumbers,
} = gameStore

const {
  numberPickerBetsMap,
  selectedNumbersSet,
  warningNumbersSet,
  maxBetCap,
  maxBetUnits,
  minBetUnits,
  isOddsGame,
  playControlSetRenderOptionMap,
} = storeToRefs(gameStore)

const rewardRateObj = computed(() => {
  return playControlSetRenderOptionMap.value.get(paddedNumber.value)?.reward_rate
})

const retainRateObj = computed(() => {
  return playControlSetRenderOptionMap.value.get(paddedNumber.value)?.retain_rate
})

const rewardRate = computed<string>(() => {
  if (!rewardRateObj.value) return ''

  const baseBn = new BigNumber(rewardRateObj.value.base)
  const changeBn = new BigNumber(rewardRateObj.value.change0)

  return baseBn.plus(changeBn).toString()
})

const retainRate = computed<string>(() => {
  if (!retainRateObj.value) return ''

  const baseBn = new BigNumber(retainRateObj.value.base)
  const changeBn = new BigNumber(retainRateObj.value.change0)

  return baseBn.plus(changeBn).toString()
})

const betUnits = computed(() => {
  const units = numberPickerBetsMap.value.get(props.number)
  return units !== 0 ? units : undefined
})

const isSelected = computed<boolean>(() => selectedNumbersSet.value.has(props.number))

const isNumberEnabled = computed<boolean>(() => {
  return playControlSetRenderOptionMap.value.get(paddedNumber.value)?.enabled || false
})

const isWarning = computed<boolean>(() => warningNumbersSet.value.has(props.number))

const containerBgColor = computed(() => {
  if (!isNumberEnabled.value) {
    return 'bg-txt-attention-disable'
  } else if (isSelected.value) {
    return 'bg-txt-attention-light'
  } else {
    return 'bg-white'
  }
})

const handleToggleNumber = (idx: number) => {
  toggleSelectedNumber(idx)
  if (isSelected.value) inputRef.value?.focus()
}

const handleInput = (e: Event) => {
  addSelectedNumbers([props.number])

  updateNumberPickerBet({
    number: props.number,
    units: +(e.target as HTMLInputElement).value,
  })
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  incrementNumberPickerBet({
    number: props.number,
    incrementUnits: chip,
  })
}
</script>
<template>
  <div
    class="flex min-h-[48px] items-center border-b-[1px] border-r-[1px] border-[#ECECEC]"
    :class="`${containerBgColor}`"
  >
    <!-- 球號 -->
    <div
      class="flex w-5/12 cursor-pointer items-center justify-center self-stretch p-1 hover:bg-txt-attention-normal"
      :class="!isNumberEnabled ? 'pointer-events-none' : ''"
      @click="handleToggleNumber(number)"
    >
      <div
        class="relative flex h-8 w-8 items-center justify-center rounded-full bg-wave-blue text-[20px] font-[700]"
      >
        {{ paddedNumber }}

        <div
          v-show="isWarning"
          class="absolute right-[-10px] top-[-10px] flex h-[15px] w-[15px] items-center justify-center"
        >
          <img class="h-full w-full" src="@/assets/images/warning-icon.svg" alt="Warning" />
        </div>
      </div>
    </div>

    <div class="flex w-7/12 flex-col gap-[3px] p-1">
      <!-- 本金 (信用版) or 賠率 (現金版) -->
      <div class="flex h-5 items-center justify-end text-[16px] font-[700] text-txt-attention">
        {{ toFixedWithoutTrailingZero(isOddsGame ? rewardRate : retainRate, 2) }}
      </div>

      <div class="flex flex-col gap-1">
        <!-- 每注金額 -->
        <div v-show="!isOddsGame" class="text-[12px] font-bold text-txt-attention">
          {{ maxBetCap }}
        </div>

        <!-- 下注單位 -->
        <div class="flex items-center font-[500] text-[#666666]">
          <div class="dropdown dropdown-top">
            <input
              class="input input-xs flex w-[46px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
              :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
              type="number"
              ref="inputRef"
              :value="betUnits"
              @input="handleInput"
              @focus="handleInputFocus"
              @keydown="preventNonNumberKeyDown"
              :placeholder="isOddsGame ? '0' : '0.00'"
              :min="minBetUnits"
              :max="maxBetUnits"
              :step="minBetUnits"
              :disabled="!isNumberEnabled"
            />
            <ChipSelector
              :chips="TEMP_CHIPS"
              :inputRef="inputRef"
              :onChipClick="handleChipClick"
              v-model:isVisible="isChipSelectorVisible"
            />
          </div>
          <template v-if="!isOddsGame">
            {{ $t('numberPicker.creditGameUnit') }}
          </template>
        </div>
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
  appearance: textfield; /* For Firefox */
  -moz-appearance: textfield; /* For older versions of Firefox */
}
</style>
