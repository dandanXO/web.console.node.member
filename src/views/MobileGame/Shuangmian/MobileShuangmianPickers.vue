<script setup lang="ts">
import { computed } from 'vue'
import { BigNumber } from 'bignumber.js'

import { useAuthStore, useGameStore, useQuancheTemaZhengmaPlayStore } from '@/stores'
import type { MobileShuangmianBetItem } from '@/types'

interface Props {
  items: MobileShuangmianBetItem[]
}

defineProps<Props>()

const selfPlayStore = useQuancheTemaZhengmaPlayStore()
const authStore = useAuthStore()
const gameStore = useGameStore()

const shuangmianDisplaySettings = computed(() => {
  return gameStore.currentGameSubPlaySettingsMap.get('SHUANGMIAN')
})

const isSymbolEnabled = (symbol: string) => {
  return !!selfPlayStore.shuangMianPlayStepMap[symbol]?.enabled
}

const handleToggleShuangmianBetType = (betType: string) => {
  if (!isSymbolEnabled(betType)) {
    return
  }

  selfPlayStore.toggleSelectedSymbol(betType)
}

const isSelected = (symbol: string) => {
  return selfPlayStore.selectedSymbolsSet.has(symbol)
}

// TODO: add to utils and reuse in other components
const getOddsTextColorClass = (symbol: string) => {
  let changeBn0: BigNumber
  let changeBn1: BigNumber

  if (authStore.isOddsMode) {
    changeBn0 = new BigNumber(selfPlayStore.getShuangmianRewardRateObj(symbol)?.change0 || '')
    changeBn1 = new BigNumber(selfPlayStore.getShuangmianRewardRateObj(symbol)?.change1 || '')
  } else {
    changeBn0 = new BigNumber(selfPlayStore.getShuangmianRetainRateObj(symbol)?.change0 || '')
    changeBn1 = new BigNumber(selfPlayStore.getShuangmianRetainRateObj(symbol)?.change1 || '')
  }

  const changeBn = changeBn0.plus(changeBn1)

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
      v-show="shuangmianDisplaySettings?.set.get(item.symbol)"
      @click="handleToggleShuangmianBetType(item.symbol)"
      :key="item.symbol"
      :class="[
        !isSymbolEnabled(item.symbol) ? 'border-none bg-[#aaaaaa]' : '',
        'flex h-[44px] items-center justify-start rounded-[8px] border border-bw-300 px-[10px]',
        isSelected(item.symbol)
          ? `bg-wave-${item.color} text-white border-wave-${item.color}`
          : 'bg-[#FFEAEA]',
      ]"
    >
      <span
        :class="[
          'mr-[10px] w-[60px] text-nowrap text-[15px] font-[700]',
          isSelected(item.symbol) ? 'text-white' : `text-wave-${item.color}`,
        ]"
      >
        {{ $t(`shuangmianDashboard.${item.label}`) }}
      </span>
      <span
        :class="[
          'font-arial text-[15px] font-[700]',
          isSelected(item.symbol) ? 'text-white' : getOddsTextColorClass(item.symbol),
        ]"
      >
        {{ selfPlayStore.getShuangmianRateDisplay(item.symbol) }}
      </span>
    </div>
  </div>
</template>
