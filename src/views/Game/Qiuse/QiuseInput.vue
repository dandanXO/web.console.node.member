<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'

import { useAuthStore, useBetStore, useGameStore } from '@/stores'
import { QiuseTypes, QiuseColors } from '@/types'
import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { getQiuseFullBetType } from '@/utils/play'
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
  enabled: boolean
}

const props = defineProps<Props>()

const TEMP_CHIPS = [10, 100, 500]

const authStore = useAuthStore()
const betStore = useBetStore()
const gameStore = useGameStore()
const { maxBetUnits, minBetUnits } = storeToRefs(gameStore)
const currentBetType = ref<QiuseTypes>(QiuseTypes.single)
const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const betUnits = computed(() => (betType: QiuseTypes) => {
  const units = betStore.danmaBetsMap.get(
    getQiuseFullBetType({
      color: props.color as QiuseColors,
      type: betType,
    }),
  )

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const handleInput = (e: Event, betType: QiuseTypes) => {
  betStore.updateDanmaBetsMap(
    getQiuseFullBetType({ color: props.color as QiuseColors, type: betType }),
    Number((e.target as HTMLInputElement).value),
  )
}

const handleInputFocus = (betType: QiuseTypes) => {
  currentBetType.value = betType
  isChipSelectorVisible.value = true
}

const handleChipClick = (chip: number) => {
  const fullBetType = getQiuseFullBetType({
    color: props.color as QiuseColors,
    type: currentBetType.value,
  })
  const currentUnits = betStore.danmaBetsMap.get(fullBetType)
  const newUnits = new BigNumber(currentUnits || 0).plus(chip).toNumber()
  betStore.updateDanmaBetsMap(fullBetType, newUnits)
}

const handleClearInput = () => {
  const fullBetType = getQiuseFullBetType({
    color: props.color as QiuseColors,
    type: currentBetType.value,
  })
  betStore.updateDanmaBetsMap(fullBetType, 0)
}

const handleInputBet = (e: Event) => {
  handleInput(e, props.betItem.betType)
}
</script>

<template>
  <div class="dropdown dropdown-top">
    <label
      class="input input-sm mr-2.5 flex h-[23px] w-[192px] min-w-[45px] items-center gap-[3px] rounded-[3px] py-[2px] focus-within:border-wave-blue focus-within:outline-none focus:bg-white focus:text-txt-card-base"
      :class="[
        betUnits(betItem.betType)
          ? 'border-wave-blue bg-white text-txt-card-base'
          : 'bg-bw-200 text-txt-card-base',
        !enabled ? 'border-none !bg-bw-300' : '',
      ]"
    >
      <input
        class="flex-1 border-none text-end text-[12px] outline-none placeholder:text-txt-card-base"
        @input="handleInputBet"
        @focus="() => handleInputFocus(betItem.betType)"
        @keydown="preventNonNumberKeyDown"
        :value="betUnits(betItem.betType)"
        :placeholder="authStore.isOddsMode ? '0' : '0.00'"
        :min="minBetUnits"
        :max="maxBetUnits"
        :step="minBetUnits"
        :disabled="!enabled"
        type="number"
        ref="inputRef"
      />
      <img
        v-show="betUnits(betItem.betType)"
        class="mr-[-8px] h-[14px] w-[14px] cursor-pointer rounded-full bg-bw-200 p-[2px]"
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
</template>

<style scoped lang="scss"></style>
