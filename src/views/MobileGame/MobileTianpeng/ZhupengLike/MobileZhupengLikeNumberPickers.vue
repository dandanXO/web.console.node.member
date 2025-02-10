<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import { useGameStore } from '@/stores'
import { TIANZHUPENG_PILLAR_COUNT } from '@/utils/constants'
import MobileTianpengPillarPicker from '../MobileTianpengPillarPicker.vue'
import MobileTianpengNumberPicker from '../MobileTianpengNumberPicker.vue'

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
    v-if="gameStore.isTianLianpeng"
    v-show="!gameStore.hasCurrentPillar"
    class="flex h-full items-center gap-2.5 p-2.5"
  >
    <MobileTianpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="0"
      :title="$t('tianpengPillarPicker.tema')"
      @click="gameStore.setCurrentPillarIndex(0)"
    />
    <span class="h-5 w-5 font-noto-sans-tc font-bold text-white">碰</span>
    <MobileTianpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="1"
      :title="$t('tianpengPillarPicker.zhengma')"
      @click="gameStore.setCurrentPillarIndex(1)"
    />
  </div>

  <div
    v-else-if="gameStore.isTianZhupengLike"
    v-show="!gameStore.hasCurrentPillar"
    class="flex flex-col gap-4 p-2.5"
  >
    <MobileTianpengPillarPicker
      v-for="n in TIANZHUPENG_PILLAR_COUNT"
      :key="n"
      clearable
      :index="n - 1"
      @click="gameStore.setCurrentPillarIndex(n - 1)"
    />
  </div>

  <div
    v-else-if="gameStore.isShuangxingLianzhupeng"
    v-show="!gameStore.hasCurrentPillar"
    class="flex h-full items-center gap-2.5 p-2.5"
  >
    <MobileTianpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="0"
      :title="$t('tianpengPillarPicker.lian2xing')"
      @click="gameStore.setCurrentPillarIndex(0)"
    />
    <span class="h-5 w-5 font-noto-sans-tc font-bold text-white">碰</span>
    <MobileTianpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="1"
      :title="$t('tianpengPillarPicker.zhu3xing')"
      @click="gameStore.setCurrentPillarIndex(1)"
    />
  </div>

  <div
    v-else-if="gameStore.isShuanglianpeng"
    v-show="!gameStore.hasCurrentPillar"
    class="flex h-full items-center gap-2.5 p-2.5"
  >
    <MobileTianpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="0"
      :title="$t('tianpengPillarPicker.lian2xing')"
      @click="gameStore.setCurrentPillarIndex(0)"
    />
    <span class="h-5 w-5 font-noto-sans-tc font-bold text-white">碰</span>
    <MobileTianpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="1"
      :title="$t('tianpengPillarPicker.lian2xing')"
      @click="gameStore.setCurrentPillarIndex(1)"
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
      <MobileTianpengNumberPicker :number="index" />
    </div>
  </div>
</template>
