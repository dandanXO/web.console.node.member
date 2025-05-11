<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { computed, type StyleValue } from 'vue'

import { useGameStore, useXingpengPlayStore } from '@/stores'
import { ZHUPENG_PILLAR_COUNT } from '@/utils/constants'
import BetActions from '@/components/BetActions'
import XingpengNumberPicker from './XingpengNumberPicker.vue'
import XingpengPillarPicker from './XingpengPillarPicker.vue'

const { t } = useI18n()
const gameStore = useGameStore()
const selfPlayStore = useXingpengPlayStore()
const { clearAllPillarsNumbers, setCurrentPillarIndex } = gameStore

const DEFAULT_COLS_COUNT = 5

const title = computed(() => {
  if (selfPlayStore.isZhupeng) return t('xingpengNumberPickers.zhupeng')
  if (selfPlayStore.isShuangxingLianzhupeng) return t('xingpengNumberPickers.shuangxinglianzhupeng')
  if (selfPlayStore.isShuanglianpeng) return t('xingpengNumberPickers.shuanglianpeng')
  return ''
})

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = Math.ceil(gameStore.currentGameNumbersCount / DEFAULT_COLS_COUNT)
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})

const handleClearNumberPickers = () => {
  clearAllPillarsNumbers()
  setCurrentPillarIndex(0)
}
</script>

<template>
  <div class="flex w-full gap-[3px] overflow-hidden rounded-br-[20px] bg-white pr-[5px]">
    <div class="flex flex-1 flex-col p-px">
      <div class="flex-1 bg-white">
        <!-- 選號器組件 -->
        <div class="flex flex-col">
          <!-- headers -->
          <div
            class="flex h-[30px] items-center bg-[#7E7E7E] p-[15px] font-noto-sans-tc text-white"
          >
            <span class="text-sm font-bold">{{ title }}</span>
            <div class="flex-1"></div>
            <span class="text-xs">{{ $t('xingpengNumberPickers.selectZhuAndThenNumbers') }}</span>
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
      </div>

      <!-- Buttons -->
      <div class="flex items-center justify-end bg-bw-100 px-[15px] py-[8px]">
        <BetActions hide-place-bet @clearAll="handleClearNumberPickers" />
      </div>
    </div>

    <div class="w-px bg-[#E8E8E8]"></div>

    <div class="flex min-w-[595px] gap-[5px]">
      <template v-if="selfPlayStore.isZhupeng">
        <XingpengPillarPicker
          v-for="n in ZHUPENG_PILLAR_COUNT"
          :key="n"
          :index="n - 1"
          class="min-w-[55px]"
          @click="gameStore.setCurrentPillarIndex(n - 1)"
        />
      </template>
      <template v-else-if="selfPlayStore.isShuangxingLianzhupeng">
        <!-- 固定 2 柱 -->
        <XingpengPillarPicker
          :index="0"
          class="min-w-[150px]"
          :title="$t('xingpengPillarPicker.lian2xing')"
          @click="gameStore.setCurrentPillarIndex(0)"
        />
        <XingpengPillarPicker
          :index="1"
          class="min-w-[150px]"
          :title="$t('xingpengPillarPicker.zhu3xing')"
          @click="gameStore.setCurrentPillarIndex(1)"
        />
      </template>
      <template v-else-if="selfPlayStore.isShuanglianpeng">
        <!-- 固定 2 柱 -->
        <XingpengPillarPicker
          :index="0"
          class="min-w-[150px]"
          :title="$t('xingpengPillarPicker.lian2xing')"
          @click="gameStore.setCurrentPillarIndex(0)"
        />
        <XingpengPillarPicker
          :index="1"
          class="min-w-[150px]"
          :title="$t('xingpengPillarPicker.lian2xing')"
          @click="gameStore.setCurrentPillarIndex(1)"
        />
      </template>
    </div>
  </div>
</template>
