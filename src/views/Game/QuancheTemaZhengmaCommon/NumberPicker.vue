<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'

import { useAuthStore, useBetStore, useGameStore, useQuancheTemaZhengmaPlayStore } from '@/stores'
import { qiuseSets } from '@/utils/constants'
import { getValidRateChangeBn } from '@/utils/rate'
import { padLeadingZero, toFixedWithoutTrailingZero } from '@/utils/numbers'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import ChipSelector from '../ChipSelector.vue'

const TEMP_CHIPS = [10, 100, 500]

interface Props {
  number: number
}

const props = defineProps<Props>()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)
const paddedNumber = computed(() => padLeadingZero(props.number, 2))

const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const authStore = useAuthStore()
const betStore = useBetStore()
const gameStore = useGameStore()
const { warningNumbersSet, maxBetCap, maxBetUnits, minBetUnits } = storeToRefs(gameStore)

const rewardRateObj = computed(() => {
  return selfPlayStore.playStepMap[paddedNumber.value]?.reward_rate
})

const retainRateObj = computed(() => {
  return selfPlayStore.playStepMap[paddedNumber.value]?.retain_rate
})

const rewardRate = computed<string>(() => {
  if (!rewardRateObj.value) return ''

  const baseBn = new BigNumber(rewardRateObj.value.base)
  const changeBn0 = new BigNumber(rewardRateObj.value.change0)
  const changeBn1 = new BigNumber(rewardRateObj.value.change1)
  const changeBn = changeBn0.plus(changeBn1)

  return baseBn.plus(changeBn).toString()
})

const retainRate = computed<string>(() => {
  if (!retainRateObj.value) return ''

  const baseBn = new BigNumber(retainRateObj.value.base)
  const changeBn0 = new BigNumber(retainRateObj.value.change0)
  const changeBn1 = new BigNumber(retainRateObj.value.change1)
  const changeBn = changeBn0.plus(changeBn1)

  return baseBn.plus(changeBn).toString()
})

const rateDisplayClasses = computed(() => {
  if (
    (authStore.isOddsMode && !rewardRateObj.value) ||
    (!authStore.isOddsMode && !retainRateObj.value)
  )
    return ''

  const changeBn = getValidRateChangeBn(
    authStore.isOddsMode ? rewardRateObj.value : retainRateObj.value,
  )

  return changeBn.isZero()
    ? 'text-wave-blue'
    : (authStore.isOddsMode ? !changeBn.isPositive() : changeBn.isPositive())
      ? 'text-wave-red'
      : 'text-wave-green'
})

const betUnits = computed(() => {
  const units = betStore.danmaBetsMap.get(props.number.toString())

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const isSelected = computed<boolean>(() => {
  return selfPlayStore.selectedNumbersSet.has(props.number)
})

const isNumberEnabled = computed<boolean>(() => {
  return !!selfPlayStore.playStepMap[paddedNumber.value]?.enabled
})

const isWarning = computed<boolean>(() => warningNumbersSet.value.has(props.number))

const color = computed<string>(() => {
  if (qiuseSets.red.has(props.number)) {
    return 'wave-red'
  } else if (qiuseSets.blue.has(props.number)) {
    return 'wave-blue'
  } else {
    return 'wave-green'
  }
})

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
  selfPlayStore.toggleSelectedNumber(idx)

  // Auto focus on selection
  if (isSelected.value) {
    inputRef.value?.focus()
  }
}

const handleInput = (e: Event) => {
  betStore.updateDanmaBetsMap(props.number.toString(), +(e.target as HTMLInputElement).value)
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  const currentUnits = betStore.danmaBetsMap.get(props.number.toString())
  const newUnits = new BigNumber(currentUnits || 0).plus(chip).toNumber()
  betStore.updateDanmaBetsMap(props.number.toString(), newUnits)
}

const handleClearInput = () => {
  betStore.updateDanmaBetsMap(props.number.toString(), 0)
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
      :class="!isNumberEnabled ? 'pointer-events-none' : ''"
      @click="handleToggleNumber(number)"
    >
      <div
        class="relative flex h-[32px] w-[32px] items-center justify-center rounded-full text-[20px] font-[700]"
        :class="`bg-${color}`"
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

    <!-- 本金 (信用版) or 賠率 (現金版) -->
    <div
      class="flex min-w-[45px] items-center justify-center p-1 text-[16px] font-[700]"
      :class="rateDisplayClasses"
    >
      {{ toFixedWithoutTrailingZero(authStore.isOddsMode ? rewardRate : retainRate, 2) }}
    </div>

    <div class="ml-auto flex flex-col items-end gap-1 p-1">
      <!-- 每注金額 -->
      <div v-show="!authStore.isOddsMode" class="text-[12px] font-[400] text-txt-attention">
        {{ maxBetCap }}
      </div>

      <!-- 下注單位 -->
      <div class="flex items-center font-[500] text-[#666666]">
        <div class="dropdown dropdown-top">
          <label
            class="input flex h-[22px] w-[70px] min-w-[65px] items-center gap-[3px] rounded-[3px] bg-bw-200 px-[8px] py-[2px] focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base"
            :class="[
              betUnits ? 'border-wave-blue bg-white' : ' border-none text-txt-card-base',
              !isNumberEnabled ? '!bg-bw-300' : '',
            ]"
          >
            <input
              class="flex-1 border-none text-end text-[12px] outline-none placeholder:text-txt-card-base"
              type="number"
              ref="inputRef"
              :value="betUnits"
              @input="handleInput"
              @focus="handleInputFocus"
              @keydown="preventNonNumberKeyDown"
              :placeholder="authStore.isOddsMode ? '0' : '0.00'"
              :min="minBetUnits"
              :max="maxBetUnits"
              :step="minBetUnits"
              :disabled="!isNumberEnabled"
            />
            <img
              v-show="betUnits"
              class="mr-[-6px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
              src="@/assets/images/modal-close-icon.svg"
              alt="close button"
              @click="handleClearInput"
            />
          </label>
          <ChipSelector
            :chips="TEMP_CHIPS"
            :inputRef="inputRef"
            :onChipClick="handleChipClick"
            v-model:isVisible="isChipSelectorVisible"
          />
        </div>
        <template v-if="!authStore.isOddsMode">
          {{ $t('numberPicker.creditGameUnit') }}
        </template>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss"></style>
