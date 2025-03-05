<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { BigNumber } from 'bignumber.js'

import { useGameStore } from '@/stores'

const { t } = useI18n()
const gameStore = useGameStore()

const items: {
  label: string
  symbol: string
  oddsObject: {
    changeBn: BigNumber
    odds: number
  }
  color: string
}[] = [
  {
    label: t('shuangmianDashboard.quancheBiggerThan'),
    symbol: 'NS_L',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: t('shuangmianDashboard.quancheSmallerThan'),
    symbol: 'NS_S',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
  {
    label: t('shuangmianDashboard.oddNumber'),
    symbol: 'NS_O',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'red',
  },
  {
    label: t('shuangmianDashboard.evenNumber'),
    symbol: 'NS_E',
    // TODO: need to get from span steps
    oddsObject: {
      changeBn: new BigNumber(0),
      odds: 0,
    },
    color: 'blue',
  },
]

const handleToggleShuangmianBetType = (betType: string) => {
  gameStore.toggleSelectedSymbol(betType)
}

const isSelected = (symbol: string) => {
  return gameStore.selectedSymbolsSet.has(symbol)
}

const getOddsTextColorClass = (changeBn: BigNumber) => {
  if (!BigNumber.isBigNumber(changeBn)) {
    changeBn = new BigNumber(changeBn)
  }

  return changeBn.isZero()
    ? 'text-txt-base'
    : changeBn.isPositive()
      ? 'text-wave-green'
      : 'text-wave-red'
}
</script>

<template>
  <div class="grid grid-cols-2 gap-2.5 p-2.5">
    <div
      v-for="item in items"
      @click="handleToggleShuangmianBetType(item.symbol)"
      :key="item.symbol"
      :class="[
        'flex h-[44px] items-center justify-start rounded-[8px] border border-bw-300 px-[10px]',
        isSelected(item.symbol)
          ? `bg-wave-${item.color} text-white border-wave-${item.color}`
          : 'bg-[#FFEAEA]',
      ]"
    >
      <span
        :class="[
          'mr-[10px] w-[60px] text-[15px] font-[700]',
          isSelected(item.symbol) ? 'text-white' : `text-wave-${item.color}`,
        ]"
      >
        {{ item.label }}
      </span>
      <span
        :class="[
          'font-arial text-[15px] font-[700]',
          isSelected(item.symbol) ? 'text-white' : getOddsTextColorClass(item.oddsObject.changeBn),
        ]"
      >
        {{ item.oddsObject.odds }}
      </span>
    </div>
  </div>
</template>
