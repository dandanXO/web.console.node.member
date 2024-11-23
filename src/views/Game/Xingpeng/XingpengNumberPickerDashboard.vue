<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, onBeforeUnmount, onBeforeMount } from 'vue'

import { useGameStore } from '@/stores'
import ExpressPicker from '../ExpressPicker.vue'
import XingpengNav from './XingpengNav.vue'
import LianpengNumberPickers from './LianpengNumberPickers.vue'
import ZhupengNumberPickers from './ZhupengNumberPickers.vue'
import ShuangxingLianzhupengPickers from './ShuangxingLianzhupengPickers.vue'

const gameStore = useGameStore()
const { resetNumberPickers, clearAllPillarsNumbers, setCurrentPillarIndex } = gameStore
const {
  currentGameId,
  currentPlayId,
  currentXingpengNavId,
  isLianpeng,
  isZhupeng,
  isShuangxingLianzhupeng,
} = storeToRefs(gameStore)

const resetPickers = () => {
  resetNumberPickers()
  clearAllPillarsNumbers()
  setCurrentPillarIndex(0)
}

watch(currentXingpengNavId, resetPickers)

onBeforeMount(() => {
  gameStore.currentXingpengNavId = 'LIANPENG'
})

onBeforeUnmount(resetPickers)
</script>
<template>
  <div class="flex-1 font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex h-10 items-center justify-between rounded-t-[20px] bg-[#363636] px-4">
      <div>
        <span class="text-[14px] font-[700] leading-[23px] text-white">
          {{ $t(`games.${currentGameId}`) }}
        </span>
        <span class="mx-1 text-[14px] font-[700] text-white">-</span>
        <span class="text-[14px] font-[700] text-main-700">{{ $t(`play.${currentPlayId}`) }}</span>
      </div>

      <XingpengNav />

      <div></div>
    </div>

    <div class="flex h-[640px]">
      <!-- 快選區 -->
      <ExpressPicker :show-add-bets-feature="false" />

      <!-- 選號區 -->
      <LianpengNumberPickers v-if="isLianpeng" />
      <ZhupengNumberPickers v-else-if="isZhupeng" />
      <ShuangxingLianzhupengPickers v-else-if="isShuangxingLianzhupeng" />
    </div>
  </div>
</template>
