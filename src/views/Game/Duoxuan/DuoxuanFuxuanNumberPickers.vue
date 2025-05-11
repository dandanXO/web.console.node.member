<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import { useAuthStore, useGameStore } from '@/stores'
import DuoxuanFuxuanNumberPicker from './DuoxuanFuxuanNumberPicker.vue'

const DEFAULT_COLS_COUNT = 5

const gameStore = useGameStore()
const authStore = useAuthStore()

const gridHeaderStyle = computed<StyleValue>(() => ({
  gridTemplateColumns: `repeat(${DEFAULT_COLS_COUNT},minmax(0,1fr))`,
}))

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})
</script>
<template>
  <div class="flex flex-col">
    <!-- headers -->
    <div class="grid bg-[#ECECEC] font-noto-sans-tc" :style="gridHeaderStyle">
      <div
        v-for="index in DEFAULT_COLS_COUNT"
        :key="index"
        class="flex items-center justify-start py-[3px] text-center text-[12px] font-[500] text-txt-card-tit"
      >
        <div class="min-w-[45px]">
          {{ $t('numberPicker.number') }}
        </div>

        <div class="flex-1">
          <template v-if="authStore.isOddsMode">
            {{ $t('numberPicker.odds') }}
          </template>
          <template v-else>
            {{ $t('numberPicker.retentionRate') }}
          </template>
        </div>
      </div>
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
        <DuoxuanFuxuanNumberPicker :number="index" />
      </div>
    </div>
  </div>
</template>
