<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import { DEFAULT_BALLS_COUNT } from '@/utils/constants'
import { useGameStore } from '@/stores'
import NumberPicker from './NumberPicker.vue'

const DEFAULT_COLS_COUNT = 5

const gameStore = useGameStore()

const gridHeaderStyle = computed<StyleValue>(() => ({
  gridTemplateColumns: `repeat(${DEFAULT_COLS_COUNT},minmax(0,1fr))`,
}))

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(DEFAULT_BALLS_COUNT / DEFAULT_COLS_COUNT)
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
    <div class="grid bg-[#ECECEC] font-noto-sans-tc" :style="gridHeaderStyle">
      <div
        v-for="index in DEFAULT_COLS_COUNT"
        :key="index"
        class="flex items-center justify-start py-[3px]"
      >
        <div class="ml-[10px] text-[12px] font-[500] text-txt-card-tit">
          {{ $t('numberPicker.number') }}
        </div>

        <div class="ml-[30px] text-[12px] font-[500] text-txt-card-tit">
          <template v-if="gameStore.isCashGame">
            {{ $t('numberPicker.odds') }}
          </template>
          <template v-else>
            {{ $t('numberPicker.retentionRate') }}
          </template>
        </div>

        <div class="ml-auto mr-[6px] text-[12px] font-[500] text-txt-card-tit">
          {{ $t('numberPicker.betAmount') }}
        </div>
      </div>
    </div>

    <!-- grid cells -->
    <div
      class="grid grid-flow-col border-l-[1px] border-t-[1px] border-[#ECECEC] bg-white"
      :style="gridCellsStyle"
    >
      <div
        v-for="index in DEFAULT_BALLS_COUNT"
        :key="index"
        class="flex items-center justify-center text-white"
      >
        <NumberPicker :number="index" />
      </div>
    </div>
  </div>
</template>
