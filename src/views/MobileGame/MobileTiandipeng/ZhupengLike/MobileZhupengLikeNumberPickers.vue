<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useToast } from 'vue-toastification'
import { computed, type StyleValue } from 'vue'

import type { TiandipengBetCountType } from '@/types'
import { useGameStore, useTiandipengPlayStore } from '@/stores'
import { MIN_TIAN_ZHU_PILLAR_COUNT } from '@/utils/constants'
import MobileTiandipengPillarPicker from '../MobileTiandipengPillarPicker.vue'
import MobileTiandipengNumberPicker from '../MobileTiandipengNumberPicker.vue'

const DEFAULT_COLS_COUNT = 5
defineProps<{ activeOdds: TiandipengBetCountType }>()

const { t } = useI18n()
const toast = useToast()
const selfPlayStore = useTiandipengPlayStore()
const gameStore = useGameStore()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return { gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))` }
})

const setCurrentPillarIndex = (index: number) => {
  const emptyIndex = selfPlayStore.findEmptyPillarInRange(index)
  if (emptyIndex > -1) {
    if (emptyIndex === 0) toast.error(t('pillarPicker.reselectTemaPillar'))
    else toast.error(t('pillarPicker.reselectPillar', { pillar: t(`number.${emptyIndex + 1}`) }))
    return
  }
  selfPlayStore.setCurrentPillarIndex(index)
}
</script>
<template>
  <!-- 先選好柱 -->
  <div
    v-if="selfPlayStore.isTianLianpeng"
    v-show="!selfPlayStore.hasCurrentPillar"
    class="flex h-full items-center gap-2.5 p-2.5"
  >
    <MobileTiandipengPillarPicker
      vertical
      class="h-full flex-1"
      :index="0"
      :title="$t('tiandipengPillarPicker.tema')"
      @click="selfPlayStore.setCurrentPillarIndex(0)"
    />
    <span class="h-5 w-5 font-noto-sans-tc font-bold text-white">碰</span>
    <MobileTiandipengPillarPicker
      vertical
      class="h-full flex-1"
      :index="1"
      :title="$t('tiandipengPillarPicker.zhengma')"
      @click="selfPlayStore.setCurrentPillarIndex(1)"
    />
  </div>

  <div
    v-else-if="selfPlayStore.isTianZhupengLike"
    v-show="!selfPlayStore.hasCurrentPillar"
    class="flex flex-col gap-4 p-2.5"
  >
    <MobileTiandipengPillarPicker
      clearable
      :index="0"
      :title="$t('tiandipengPillarPicker.te')"
      @click="selfPlayStore.setCurrentPillarIndex(0)"
    />

    <MobileTiandipengPillarPicker
      v-for="n in MIN_TIAN_ZHU_PILLAR_COUNT"
      :key="n"
      clearable
      :index="n"
      :title="String(n)"
      @click="setCurrentPillarIndex(n)"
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
      <MobileTiandipengNumberPicker :number="index" :active-odds="activeOdds" />
    </div>
  </div>
</template>
