<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import BigNumber from 'bignumber.js'

import { useGameStore } from '@/stores'
import { qiuseSets, qiuseBetTypeToSymbolMap } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { useNumberRateObject } from '@/composables'
import { QiuseColors, QiuseTypes, QiusePickType } from '@/types'

interface Props {
  color: QiuseColors
  tabIndex: number
  pickType: QiusePickType
}

const props = defineProps<Props>()

const { t } = useI18n()

const gameStore = useGameStore()

const {
  getQiuseNumberGeneralRewardRateObject,
  getQiuseNumberSpecialRewardRateObject,
  getQiuseNumberGeneralRetainRateObject,
  getQiuseNumberSpecialRetainRateObject,
} = gameStore
const { isOddsGame } = storeToRefs(gameStore)

const getOddsForBetType = (betType: QiuseTypes) => {
  // 建立完整的symbol，例如: 'R_B_O' 代表 red big odd
  const baseSymbol = props.color.toUpperCase()[0]
  const suffix = qiuseBetTypeToSymbolMap[betType] || ''
  const fullSymbol = `${baseSymbol}${suffix}`

  const isSpecial = props.pickType === QiusePickType.special

  return getRateObject(fullSymbol, isSpecial)
}

const colorText = computed(() => t(`qiuse.${props.color}`))

const getRateObject = (symbol: string, isSpecial: boolean) => {
  const rateObject = isSpecial
    ? isOddsGame.value
      ? getQiuseNumberSpecialRewardRateObject(symbol)
      : getQiuseNumberSpecialRetainRateObject(symbol)
    : isOddsGame.value
      ? getQiuseNumberGeneralRewardRateObject(props.tabIndex.toString(), symbol)
      : getQiuseNumberGeneralRetainRateObject(props.tabIndex.toString(), symbol)

  if (!rateObject) return ''

  const { base, change0, change1 } = rateObject
  return toFixedWithoutTrailingZero(new BigNumber(base).plus(change0).plus(change1).toString(), 2)
}

const handleToggleQiuseBetType = (betType: QiuseTypes) => {
  gameStore.toggleQiuseSelectedBetType(props.color, betType)
}

const groups = computed(() => [
  [
    {
      label: '',
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.single),
      betType: QiuseTypes.single,
    },
  ],
  [
    {
      label: t('qiuse.big'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.big),
      betType: QiuseTypes.big,
    },
    {
      label: t('qiuse.small'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.small),
      betType: QiuseTypes.small,
    },
  ],
  [
    {
      label: t('qiuse.odd'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.odd),
      betType: QiuseTypes.odd,
    },
    {
      label: t('qiuse.even'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.even),
      betType: QiuseTypes.even,
    },
  ],
  [
    {
      label: t('qiuse.bigOdd'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.bigOdd),
      betType: QiuseTypes.bigOdd,
    },
    {
      label: t('qiuse.bigEven'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.bigEven),
      betType: QiuseTypes.bigEven,
    },
    {
      label: t('qiuse.smallOdd'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.smallOdd),
      betType: QiuseTypes.smallOdd,
    },
    {
      label: t('qiuse.smallEven'),
      placeholder: '0',
      odds: getOddsForBetType(QiuseTypes.smallEven),
      betType: QiuseTypes.smallEven,
    },
  ],
])

const isSelected = (betType: QiuseTypes) => {
  return gameStore.qiuseSelectedBetTypesSet.has(`${props.color}-${betType}`)
}
</script>

<template>
  <div class="grid grid-cols-2 gap-[10px] p-[10px] font-noto-sans-tc">
    <template v-for="(group, groupIndex) in groups" :key="`group-${groupIndex}`">
      <div
        v-if="groupIndex === 0"
        @click="handleToggleQiuseBetType(QiuseTypes.single)"
        :class="[
          'border-wave-${color} col-span-2 flex h-[44px] items-center justify-start rounded-[8px] border px-[10px]',
          isSelected(QiuseTypes.single)
            ? `bg-wave-${color} text-white border-wave-${color}`
            : 'bg-[#FFEAEA]',
        ]"
      >
        <span
          :class="[
            'mr-[10px] w-[60px] text-[15px] font-[700]',
            isSelected(QiuseTypes.single) ? 'text-white' : `text-wave-${color}`,
          ]"
        >
          {{ colorText }}
        </span>
        <span
          :class="[
            'font-arial text-[15px] font-[700]',
            isSelected(QiuseTypes.single) ? 'text-white' : 'text-txt-card-base',
          ]"
        >
          {{ groups[0][0].odds }}
        </span>
      </div>

      <!-- 其他元素 -->
      <div
        v-else
        v-for="(betItem, betIndex) in group"
        @click="handleToggleQiuseBetType(betItem.betType)"
        :key="`${betItem.label}-${betIndex}`"
        :class="[
          'border-wave-${color} flex h-[44px] items-center justify-start rounded-[8px] border px-[10px]',
          isSelected(betItem.betType)
            ? `bg-wave-${color} text-white border-wave-${color}`
            : 'bg-[#FFEAEA]',
        ]"
      >
        <span
          :class="[
            'mr-[10px] w-[60px] text-[15px] font-[700]',
            isSelected(betItem.betType) ? 'text-white' : `text-wave-${color}`,
          ]"
        >
          {{ colorText }}{{ betItem.label }}
        </span>
        <span
          :class="[
            'font-arial text-[15px] font-[700]',
            isSelected(betItem.betType) ? 'text-white' : 'text-txt-card-base',
          ]"
        >
          {{ betItem.odds }}
        </span>
      </div>
    </template>
  </div>
</template>
