<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import { useGameStore } from '@/stores'
import XingpengNumberPicker from './XingpengNumberPicker.vue'

const DEFAULT_COLS_COUNT = 5

const gameStore = useGameStore()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})

/**
 * TODO: NumberPicker 的 v-for 來源是一個完整的 array, array item 中有單個 NumberPicker
 * 所需的所有資料 (array from game store)
 */
</script>
<template>
  <div class="flex flex-col">
    <!-- headers -->
    <div class="flex h-[30px] items-center bg-[#7E7E7E] p-[15px] font-noto-sans-tc text-white">
      <span class="text-sm font-bold">連碰</span>
      <div class="flex-1"></div>
      <span class="text-xs">請點選號碼</span>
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
</template>
