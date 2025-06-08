<script setup lang="ts">
import { computed, nextTick, onBeforeMount, type StyleValue } from 'vue'

import { useGameStore, useXingpengPlayStore } from '@/stores'
import { MOBILE_MIN_ZHU_PILLAR_COUNT } from '@/utils/constants'
import MobileXingpengPillarPicker from '../MobileXingpengPillarPicker.vue'
import MobileXingpengNumberPicker from '../MobileXingpengNumberPicker.vue'

const DEFAULT_COLS_COUNT = 5

const gameStore = useGameStore()
const selfPlayStore = useXingpengPlayStore()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return { gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))` }
})

const handleAddPillar = async () => {
  selfPlayStore.pillarCount++
  await nextTick()
  const outerContainerEl = document.getElementById('mobileGameViewContainer')
  outerContainerEl?.scrollTo({
    top: outerContainerEl?.scrollHeight,
    behavior: 'smooth',
  })
}

onBeforeMount(() => {
  selfPlayStore.pillarCount = MOBILE_MIN_ZHU_PILLAR_COUNT
})
</script>
<template>
  <!-- 先選好柱 -->
  <div
    v-if="selfPlayStore.isZhupeng"
    v-show="!selfPlayStore.hasCurrentPillar"
    class="flex flex-col gap-4 p-2.5"
  >
    <MobileXingpengPillarPicker
      v-for="n in selfPlayStore.pillarCount"
      :key="n"
      clearable
      :index="n - 1"
      @click="selfPlayStore.setCurrentPillarIndex(n - 1)"
    />

    <div class="mt-1 flex items-center justify-center">
      <div class="rounded-full bg-[#686767] p-1" @click="handleAddPillar">
        <img class="block h-4 w-4" src="@/assets/images/mobile/pillar-add-numbers.svg" alt="add" />
      </div>
    </div>
  </div>

  <div
    v-else-if="selfPlayStore.isShuangxingLianzhupeng"
    v-show="!selfPlayStore.hasCurrentPillar"
    class="flex h-full items-center gap-2.5 p-2.5"
  >
    <MobileXingpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="0"
      :title="$t('xingpengPillarPicker.lian2xing')"
      @click="selfPlayStore.setCurrentPillarIndex(0)"
    />
    <span class="h-5 w-5 font-noto-sans-tc font-bold text-white">碰</span>
    <MobileXingpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="1"
      :title="$t('xingpengPillarPicker.zhu3xing')"
      @click="selfPlayStore.setCurrentPillarIndex(1)"
    />
  </div>

  <div
    v-else-if="selfPlayStore.isShuanglianpeng"
    v-show="!selfPlayStore.hasCurrentPillar"
    class="flex h-full items-center gap-2.5 p-2.5"
  >
    <MobileXingpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="0"
      :title="$t('xingpengPillarPicker.lian2xing')"
      @click="selfPlayStore.setCurrentPillarIndex(0)"
    />
    <span class="h-5 w-5 font-noto-sans-tc font-bold text-white">碰</span>
    <MobileXingpengPillarPicker
      vertical
      class="h-full flex-1"
      :index="1"
      :title="$t('xingpengPillarPicker.lian2xing')"
      @click="selfPlayStore.setCurrentPillarIndex(1)"
    />
  </div>

  <!-- 再選球 -->
  <div
    v-show="selfPlayStore.hasCurrentPillar"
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
