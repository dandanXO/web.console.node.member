<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'

import { BallColorType, BallColorBetType, BallColorPickType } from '@/types'
import { useGameStore } from '@/stores'
import { ballColorBetTypeToSymbolMap } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import BallColorInput from './BallColorInput.vue'

const gameStore = useGameStore()
const {
  getQiuseNumberGeneralRewardRateObject,
  getQiuseNumberSpecialRewardRateObject,
  getQiuseNumberGeneralRetainRateObject,
  getQiuseNumberSpecialRetainRateObject,
} = gameStore
const { isOddsGame } = storeToRefs(gameStore)

interface Props {
  ballColor: BallColorType
  ballIndex: number
  pickType: BallColorPickType
}

const props = defineProps<Props>()

const { t } = useI18n()

const boxClass = computed(() => `border-wave-${props.ballColor} bg-wave-light-${props.ballColor}`)

const textColorClass = computed(() => `text-wave-${props.ballColor}`)

const ballColorText = computed(() => t(`ballColor.${props.ballColor}`))

const getOddsForBetType = (betType: BallColorBetType) => {
  // 建立完整的symbol，例如: 'R_B_O' 代表 red big odd
  const baseSymbol = props.ballColor.toUpperCase()[0]
  const suffix = ballColorBetTypeToSymbolMap[betType] || ''
  const fullSymbol = `${baseSymbol}${suffix}`

  if (props.pickType === BallColorPickType.special) {
    return getSpecialRateObject(fullSymbol)
  }

  return getGeneralRateObject(fullSymbol)
}

const getGeneralRateObject = (symbol: string) => {
  const generalObject = isOddsGame.value
    ? getQiuseNumberGeneralRewardRateObject(props.ballIndex.toString(), symbol)
    : getQiuseNumberGeneralRetainRateObject(props.ballIndex.toString(), symbol)

  if (!generalObject) return ''

  const base = new BigNumber(generalObject.base)
  const change0 = new BigNumber(generalObject.change0)
  const change1 = new BigNumber(generalObject.change1)

  return toFixedWithoutTrailingZero(base.plus(change0).plus(change1).toString(), 2)
}

const getSpecialRateObject = (symbol: string) => {
  const specialObject = isOddsGame.value
    ? getQiuseNumberSpecialRewardRateObject(symbol)
    : getQiuseNumberSpecialRetainRateObject(symbol)

  if (!specialObject) return ''
  const base = new BigNumber(specialObject.base)
  const change0 = new BigNumber(specialObject.change0)
  const change1 = new BigNumber(specialObject.change1)

  return toFixedWithoutTrailingZero(base.plus(change0).plus(change1).toString(), 2)
}

const groups = computed(() => [
  [
    {
      label: '',
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.single),
      betType: BallColorBetType.single,
    },
  ],
  [
    {
      label: t('ballColor.big'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.big),
      betType: BallColorBetType.big,
    },
    {
      label: t('ballColor.small'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.small),
      betType: BallColorBetType.small,
    },
  ],
  [
    {
      label: t('ballColor.odd'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.odd),
      betType: BallColorBetType.odd,
    },
    {
      label: t('ballColor.even'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.even),
      betType: BallColorBetType.even,
    },
  ],
  [
    {
      label: t('ballColor.bigOdd'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.bigOdd),
      betType: BallColorBetType.bigOdd,
    },
    {
      label: t('ballColor.bigEven'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.bigEven),
      betType: BallColorBetType.bigEven,
    },
    {
      label: t('ballColor.smallOdd'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.smallOdd),
      betType: BallColorBetType.smallOdd,
    },
    {
      label: t('ballColor.smallEven'),
      placeholder: '0',
      odds: getOddsForBetType(BallColorBetType.smallEven),
      betType: BallColorBetType.smallEven,
    },
  ],
])
</script>

<template>
  <div
    class="flex w-[355px] flex-col rounded-lg border bg-base-100 px-[10px] pt-[10px]"
    :class="boxClass"
  >
    <template v-for="(group, groupIndex) in groups">
      <div
        v-for="(betItem, betIndex) in group"
        :key="`${betItem.label}-${betIndex}`"
        class="my-[10px] flex items-center justify-between px-[15px] pb-[10px]"
      >
        <span class="min-w-[56px]" :class="textColorClass">
          {{ ballColorText }}{{ betItem.label }}
        </span>
        <div class="flex items-center font-[500] text-[#666666]">
          <BallColorInput :betItem="betItem" :ballColor="ballColor" />
        </div>
        <div class="w-[45px] text-right font-bold text-txt-card-base">{{ betItem.odds }}</div>
      </div>
      <div
        v-if="groupIndex !== groups.length - 1"
        :key="groupIndex"
        class="mb-[10px] h-[1px] bg-gray-300"
      />
    </template>
  </div>
</template>

<style scopedlang="scss">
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
