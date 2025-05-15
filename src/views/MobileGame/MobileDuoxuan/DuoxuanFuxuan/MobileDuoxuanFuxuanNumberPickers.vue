<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import { useGameStore } from '@/stores'
import MobileDuoxuanFuxuanNumberPicker from './MobileDuoxuanFuxuanNumberPicker.vue'

const DEFAULT_COLS_COUNT = 5

const gameStore = useGameStore()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})
</script>
<template>
  <div class="grid grid-flow-col gap-2.5 p-2.5" :style="gridCellsStyle">
    <div
      v-for="index in gameStore.currentGameNumbersCount"
      :key="index"
      class="flex items-center justify-center text-white"
    >
      <MobileDuoxuanFuxuanNumberPicker :number="index" />
    </div>
  </div>
</template>
