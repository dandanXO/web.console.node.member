<script setup lang="ts">
import { computed, ref } from 'vue'
import BigNumber from 'bignumber.js'

import { preventNonNumberKeyDown } from '@/utils/keyboard'
import { useGameStore } from '@/stores'
import type { ShuangmianSymbol } from '@/types/play'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

import ChipSelector from './ChipSelector.vue'

const TEMP_CHIPS = [10, 100, 500]

interface Props {
  titleColor: string
  titleText: string
  symbol: ShuangmianSymbol
  isZhengma?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isZhengma: false,
})
const gameStore = useGameStore()

const inputRef = ref<HTMLInputElement>()
const isChipSelectorVisible = ref(false)

const betUnits = computed(() => {
  const units = gameStore.shuangmianBetsMap.get(props.symbol)

  // Return undefined when value is 0, so that the placeholder "0.00" could be shown.
  return units !== 0 ? units : undefined
})

const getRewardRateObj = (symbol: string) => {
  if (gameStore.currentPlayId === 'ZHENGMA')
    return gameStore.getZhengmaShuangmianRewardRateObject(gameStore.zhengmaBallIndex, symbol)
  return gameStore.playControlShuangmianRenderOptionMap.get(symbol)?.reward_rate
}

const getRetainRateObj = (symbol: string) => {
  if (gameStore.currentPlayId === 'ZHENGMA')
    return gameStore.getZhengmaShuangmianRetainRateObject(gameStore.zhengmaBallIndex, symbol)
  return gameStore.playControlShuangmianRenderOptionMap.get(symbol)?.retain_rate
}

const getRewardRate = (symbol: string) => {
  const rewardRateObj = getRewardRateObj(symbol)
  if (!rewardRateObj) return ''

  const baseBn = new BigNumber(rewardRateObj.base)
  const changeBn = new BigNumber(rewardRateObj.change0)

  return baseBn.plus(changeBn).toString()
}

const getRetainRate = (symbol: string) => {
  const retainRateObj = getRetainRateObj(symbol)
  if (!retainRateObj) return ''

  const baseBn = new BigNumber(retainRateObj.base)
  const changeBn = new BigNumber(retainRateObj.change0)

  return baseBn.plus(changeBn).toString()
}

const handleInputFocus = () => {
  isChipSelectorVisible.value = true
}

const handleInput = (e: Event) => {
  gameStore.updateShuangmianBet({
    symbol: props.symbol,
    units: +(e.target as HTMLInputElement).value,
  })
}

const handleChipClick = (chip: number) => {
  gameStore.incrementShuangmianBet({
    symbol: props.symbol,
    incrementUnits: chip,
  })
}
</script>
<template>
  <div class="grid w-full grid-cols-3 content-start items-center gap-[10px] py-[10px]">
    <div
      class="flex items-center justify-center text-nowrap pl-[10px] text-[12px] font-[700]"
      :class="`text-${titleColor}`"
    >
      {{ titleText }}
    </div>

    <div class="dropdown dropdown-top">
      <input
        class="input input-sm mr-1 flex w-[65px] min-w-[45px] rounded-[3px] py-[2px] text-end text-[12px] focus:border-none focus:outline-none focus:placeholder:text-transparent"
        :class="`${betUnits ? 'bg-[#929292] text-white' : 'bg-[#ECECEC] text-[#66666680]'}`"
        type="number"
        ref="inputRef"
        :value="betUnits"
        @input="handleInput"
        @focus="handleInputFocus"
        :placeholder="gameStore.isOddsGame ? '0' : '0.00'"
        @keydown="preventNonNumberKeyDown"
        :min="gameStore.minBetUnits"
        :max="gameStore.maxBetUnits"
        :step="gameStore.minBetUnits"
      />
      <ChipSelector
        :chips="TEMP_CHIPS"
        :inputRef="inputRef"
        :onChipClick="handleChipClick"
        v-model:isVisible="isChipSelectorVisible"
      />
    </div>

    <div class="flex items-center justify-center text-[16px] font-[700] text-txt-base">
      {{
        toFixedWithoutTrailingZero(
          gameStore.isOddsGame ? getRewardRate(symbol) : getRetainRate(symbol),
          2,
        ) || '-'
      }}
    </div>
  </div>
</template>
<style scoped lang="scss"></style>
