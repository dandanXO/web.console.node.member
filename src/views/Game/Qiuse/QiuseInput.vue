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

const isSymbolEnabled = computed<boolean>(
  () => false, // TODO: 先預設為 false, 後續需改為根據 qiuseStepPlayData 判斷 (SL-541)
)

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
</script>

<template>
  <div class="dropdown dropdown-top">
    <input
      @input="(e) => handleInput(e, betItem.betType)"
      @focus="() => handleInputFocus(betItem.betType)"
      @keydown="preventNonNumberKeyDown"
      :value="betUnits(betItem.betType)"
      :placeholder="authStore.isOddsMode ? '0' : '0.00'"
      :min="minBetUnits"
      :max="maxBetUnits"
      :step="minBetUnits"
      :disabled="isSymbolEnabled"
      :class="`${betUnits(betItem.betType) ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
      type="number"
      ref="inputRef"
      class="input input-sm mr-2.5 flex h-[23px] w-[192px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:bg-bw-600 focus:outline-none focus:placeholder:text-transparent disabled:border-none disabled:bg-bw-300"
    />
    <ChipSelector
      :chips="TEMP_CHIPS"
      :inputRef="inputRef"
      :onChipClick="handleChipClick"
      v-model:isVisible="isChipSelectorVisible"
    />
  </div>
</template>

<style scoped lang="scss"></style>
