<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, h, type StyleValue } from 'vue'

import { useGameStore } from '@/stores'
import toastCloseIcon from '@/assets/images/toast-close-icon.svg'
import MobileXingpengPillarPicker from '../MobileXingpengPillarPicker.vue'
import MobileXingpengNumberPicker from '../MobileXingpengNumberPicker.vue'

const PILLAR_COUNT = 8

const DEFAULT_COLS_COUNT = 5

const { t } = useI18n()

const toast = useToast()

const gameStore = useGameStore()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})

const pickPillar = (index: number) => {
  const success = gameStore.setCurrentPillarIndex(index)
  if (!success) {
    const firstEmptyPillar = gameStore.getFirstEmptyPillarIndex(PILLAR_COUNT) + 1
    toast.error(
      t('shuangmianDashboard.reselectPillar', { pillar: t(`number.${firstEmptyPillar}`) }),
      { closeButton: h('img', { src: toastCloseIcon }) },
    )
  }
}
</script>
<template>
  <!-- 先選好柱 -->
  <div v-show="!gameStore.hasCurrentPillar" class="flex flex-col gap-4 p-2.5">
    <MobileXingpengPillarPicker
      v-for="n in PILLAR_COUNT"
      :key="n"
      :index="n - 1"
      @click="pickPillar(n - 1)"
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
