<script setup lang="ts">
import { computed, type StyleValue } from 'vue'
import { useI18n } from 'vue-i18n'

import { useBetStore, useGameStore } from '@/stores'
import BetActions from '@/components/BetActions'
import TiandipengNumberPicker from './TiandipengNumberPicker.vue'

const DEFAULT_COLS_COUNT = 5

const { t } = useI18n()
const gameStore = useGameStore()
const betStore = useBetStore()
const { resetNumberPickers, resetTiandipengBetAmounts } = gameStore

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})

const headerTitle = computed(() => {
  if (gameStore.isThreeZhongTwo) return t('tiandipengNumberPickers.threeZhongTwo')
  if (gameStore.isTwoZhongTe) return t('tiandipengNumberPickers.twoZhongTe')
  return t('tiandipengNumberPickers.lianpeng')
})

const handleClearNumberPickers = () => {
  resetNumberPickers()
  resetTiandipengBetAmounts()
}

const handleTestConfirmBet = () => {
  betStore.postBetsToWs({ isTest: true })
}
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="flex-1 bg-white">
      <!-- 選號器組件 -->
      <div class="flex flex-col">
        <!-- headers -->
        <div class="flex h-[30px] items-center bg-[#7E7E7E] p-[15px] font-noto-sans-tc text-white">
          <span class="text-sm font-bold">{{ headerTitle }}</span>
          <div class="flex-1"></div>
          <span class="text-xs">{{ $t('tiandipengNumberPickers.pleaseSelectNumbers') }}</span>
        </div>

        <!-- grid cells -->
        <div
          class="grid grid-flow-col border-l-[1px] border-t-[1px] border-[#ECECEC] bg-white"
          :style="gridCellsStyle"
        >
          <div
            v-for="index in gameStore.currentGameNumbersCount"
            :key="index"
            class="flex items-center justify-center text-white"
          >
            <TiandipengNumberPicker :number="index" />
          </div>
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="flex items-center justify-end rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
      <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
    </div>
  </div>
</template>
