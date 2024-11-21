<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'

import { type QiuseColors, QiuseTypes } from '@/types'
import { useGameStore } from '@/stores'
import { qiuseBetTypeToSymbolMap } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

const props = defineProps<{
  fullBetType: string
  focused: boolean
  color: QiuseColors
  betType: QiuseTypes
  selectedBall: string
}>()

defineEmits(['input-focus', 'input-click'])

const gameStore = useGameStore()
const {
  getQiuseNumberGeneralRewardRateObject,
  getQiuseNumberSpecialRewardRateObject,
  getQiuseNumberGeneralRetainRateObject,
  getQiuseNumberSpecialRetainRateObject,
} = gameStore

const { isOddsGame } = storeToRefs(gameStore)
const isSpecial = computed(() => props.selectedBall === 'tema')

const getRateObject = (symbol: string) => {
  const rateObject = isSpecial.value
    ? isOddsGame.value
      ? getQiuseNumberSpecialRewardRateObject(symbol)
      : getQiuseNumberSpecialRetainRateObject(symbol)
    : isOddsGame.value
      ? getQiuseNumberGeneralRewardRateObject(props.selectedBall, symbol)
      : getQiuseNumberGeneralRetainRateObject(props.selectedBall.toString(), symbol)

  if (!rateObject) return ''

  const { base, change0, change1 } = rateObject
  return toFixedWithoutTrailingZero(new BigNumber(base).plus(change0).plus(change1).toString(), 2)
}

const betUnits = computed(() => {
  const v = gameStore.qiuseBetsMap.get(props.fullBetType)
  return v !== 0 ? v : undefined
})
</script>

<template>
  <div class="flex h-9 items-center gap-[5px] p-[5px]">
    <div class="flex items-center gap-[3px] p-[5px] font-arial text-base">
      <span :class="`min-w-[45px] text-[15px] font-bold text-wave-${color}`">
        {{ $t(`qiuse.${props.color}`)
        }}{{ betType === QiuseTypes.single ? '' : $t(`qiuse.${betType}`) }}
      </span>

      <span class="text-txt-card-base">@</span>

      <span :class="`text-wave-${color} w-[30px]`">
        {{ getRateObject(props.color.toUpperCase()[0] + qiuseBetTypeToSymbolMap[props.betType]) }}
      </span>
    </div>

    <input
      readonly
      type="number"
      placeholder="0"
      class="input input-sm ml-[5px] min-w-0 flex-1 rounded-[3px] border-bw-200 px-2.5 py-2 font-arial text-sm text-txt-base placeholder:text-txt-base/70 focus:border-bw-200 focus:outline-none disabled:border-none disabled:bg-bw-300"
      :class="{ 'font-bold': !!betUnits, '!border-wave-blue': focused }"
      :value="betUnits"
      @focus="$emit('input-focus')"
      @click="$emit('input-click')"
    />
  </div>
</template>
