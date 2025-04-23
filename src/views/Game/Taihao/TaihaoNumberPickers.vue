<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import { useAuthStore } from '@/stores'
import TaihaoNumberPicker from './TaihaoNumberPicker.vue'

const DEFAULT_COLS_COUNT = 10

const TAIHAO_NUMBERS = Array.from({ length: 100 }, (_, index) => index) // start from 0

const authStore = useAuthStore()

const gridHeaderStyle = computed<StyleValue>(() => ({
  gridTemplateColumns: `repeat(${DEFAULT_COLS_COUNT},minmax(0,1fr))`,
}))

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(TAIHAO_NUMBERS.length / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})
</script>
<template>
  <div class="flex flex-col">
    <!-- headers -->
    <div class="grid h-[25px] bg-[#ECECEC] font-noto-sans-tc" :style="gridHeaderStyle">
      <div v-for="index in DEFAULT_COLS_COUNT" :key="index" class="flex items-center">
        <div class="w-5/12 text-center text-[12px] font-[500] text-txt-card-tit">
          {{ $t('numberPicker.number') }}
        </div>

        <div class="w-7/12 text-center text-[12px] font-[500] text-txt-card-tit">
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
        v-for="num in TAIHAO_NUMBERS"
        :key="num"
        class="flex items-center justify-center text-white"
      >
        <TaihaoNumberPicker :number="num" />
      </div>
    </div>
  </div>
</template>
