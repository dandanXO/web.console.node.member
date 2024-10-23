<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'

import { useGameStore } from '@/stores'
import BetActions from '@/components/BetActions/'
import ExpressPicker from '../ExpressPicker.vue'
import XingpengNav from './XingpengNav.vue'
import XingpengNumberPickers from './XingpengNumberPickers.vue'

const gameStore = useGameStore()
const { resetNumberPickers, resetXingpengBetAmounts, postCurrentBetsToWs } = gameStore
const { currentGameId, currentPlayId } = storeToRefs(gameStore)

const handleClearNumberPickers = () => {
  resetNumberPickers()
  resetXingpengBetAmounts()
}

const handleTestConfirmBet = () => {
  postCurrentBetsToWs({ isTest: true })
}

onBeforeUnmount(() => {
  resetNumberPickers()
})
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

    <div class="flex">
      <!-- 快選區 -->
      <ExpressPicker :show-add-bets-feature="false" />

      <!-- 選號區 -->
      <div class="flex flex-1 flex-col">
        <div class="flex-1 bg-white">
          <!-- 選號器組件 -->
          <XingpengNumberPickers />
        </div>

        <!-- Buttons -->
        <div class="flex items-center justify-end rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
          <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
        </div>
      </div>
    </div>
  </div>
</template>
