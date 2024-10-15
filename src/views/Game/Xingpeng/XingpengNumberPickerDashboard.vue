<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'

import { useGameStore } from '@/stores'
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
        <div
          class="flex items-center justify-end gap-[5px] rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]"
        >
          <button
            class="btn h-6 min-h-fit rounded-[100px] border-none bg-[#666] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-txt-card-tit"
            @click="handleClearNumberPickers"
          >
            {{ $t('numberPickerDashboard.clearAll') }}
          </button>

          <button
            class="btn btn-primary h-6 min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
            @click="handleTestConfirmBet"
          >
            {{ $t('numberPickerDashboard.placeBet') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
/* Override daisyUI tabs CSS */
.zhengma-tabs.tabs-bordered {
  & > button.tab {
    border-color: transparent;
    color: theme('colors.txt-card-base');
    background-color: #f6f6f6;
    border-bottom-width: 3px;
  }

  & > button.tab.tab-active {
    color: theme('colors.txt-card-tit');
    background-color: white;
    border-color: theme('colors.main-700');
  }
}
</style>
