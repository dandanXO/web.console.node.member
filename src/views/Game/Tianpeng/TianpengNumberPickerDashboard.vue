<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { watch, onBeforeUnmount, onBeforeMount } from 'vue'

import { useGameStore } from '@/stores'
import ExpressPicker from '../ExpressPicker.vue'
import TianpengNav from './TianpengNav.vue'
import LianpengLikeNumberPickers from './LianpengLikeNumberPickers.vue'
import ZhupengLikeNumberPickers from './ZhupengLikeNumberPickers.vue'

const gameStore = useGameStore()
const { resetNumberPickers, clearAllPillarsNumbers, setCurrentPillarIndex } = gameStore
const {
  currentGameId,
  currentPlayId,
  currentTianpengNavId,
  isTianLianpengLike,
  isTianZhupengLike,
} = storeToRefs(gameStore)

const resetPickers = () => {
  resetNumberPickers()
  clearAllPillarsNumbers()
  setCurrentPillarIndex(0)
}

watch(currentTianpengNavId, resetPickers)

onBeforeMount(() => {
  gameStore.currentTianpengNavId = 'TIANLIANPENG'
  gameStore.currentPillarIndex = 0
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

      <TianpengNav />

      <div></div>
    </div>

    <div class="flex h-[640px]">
      <!-- 快選區 -->
      <ExpressPicker :show-add-bets-feature="false" />

      <!-- 選號區 -->
      <LianpengLikeNumberPickers v-if="isTianLianpengLike" />
      <ZhupengLikeNumberPickers v-if="isTianZhupengLike" />
    </div>
  </div>
</template>
