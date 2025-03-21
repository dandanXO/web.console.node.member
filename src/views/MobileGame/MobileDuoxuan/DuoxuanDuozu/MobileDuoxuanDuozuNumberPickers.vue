<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import { useGameStore } from '@/stores'
import { DUOXUANBUZHONG_DUOZU_PILLAR_COUNT } from '@/utils/constants'
import MobileXingpengPillarPicker from '../MobileXingpengPillarPicker.vue'
import MobileXingpengNumberPicker from '../MobileXingpengNumberPicker.vue'

const DEFAULT_COLS_COUNT = 5

const gameStore = useGameStore()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return { gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))` }
})
</script>
<template>
  <!-- 先選好柱 -->
  <div
    v-if="gameStore.isZhupeng"
    v-show="!gameStore.hasCurrentPillar"
    class="flex flex-col gap-4 p-2.5"
  >
    <MobileXingpengPillarPicker
      v-for="n in DUOXUANBUZHONG_DUOZU_PILLAR_COUNT"
      :key="n"
      clearable
      :index="n - 1"
      @click="gameStore.setCurrentPillarIndex(n - 1)"
    />
  </div>

  <!-- 再選球 -->
  <div
    v-show="gameStore.hasCurrentPillar"
    class="grid grid-flow-col gap-2.5 p-2.5"
    :style="gridCellsStyle"
  >
    <div
      v-for="index in gameStore.currentGameNumbersCount"
      :key="index"
      class="flex items-center justify-center text-white"
    >
      <MobileXingpengNumberPicker :number="index" />
    </div>
  </div>
</template>
