<script setup lang="ts">
import { computed, type StyleValue } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore, useXingpengPlayStore } from '@/stores'
import XingpengNumberPicker from './XingpengNumberPicker.vue'

const DEFAULT_COLS_COUNT = 10

const { t } = useI18n()
const gameStore = useGameStore()
const selfPlayStore = useXingpengPlayStore()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})

const headerTitle = computed(() => {
  if (selfPlayStore.isThreeZhongTwo) return t('xingpengNumberPickers.threeZhongTwo')
  if (selfPlayStore.isTwoZhongTe) return t('xingpengNumberPickers.twoZhongTe')
  return t('xingpengNumberPickers.lianpeng')
})
</script>

<template>
  <div class="flex flex-1 flex-col">
    <div class="flex-1 rounded-br-[20px] bg-white">
      <!-- 選號器組件 -->
      <div class="flex flex-col">
        <!-- headers -->
        <div class="flex h-[30px] items-center bg-[#7E7E7E] p-[15px] font-noto-sans-tc text-white">
          <span class="text-sm font-bold">{{ headerTitle }}</span>
          <div class="flex-1"></div>
          <span class="text-xs">{{ $t('xingpengNumberPickers.pleaseSelectNumbers') }}</span>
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
            <XingpengNumberPicker :number="index" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
