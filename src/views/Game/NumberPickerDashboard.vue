<script setup lang="ts">
import { onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'

import { useGameStore } from '@/stores'
import ExpressPicker from './ExpressPicker.vue'
import NumberPickers from './NumberPickers.vue'
import { ZHENGMA_BALLS_COUNT } from '@/utils/constants'

const gameStore = useGameStore()
const { resetNumberPickers, placeNumberPickerBets } = gameStore
const { currentGameId, currentPlayId, zhengmaBallIndex } = storeToRefs(gameStore)

const handlePlaceBets = () => {
  placeNumberPickerBets()
}

const handleClearNumberPickers = () => {
  gameStore.resetNumberPickers()
}

const handleTestConfirmBet = () => {
  gameStore.postCurrentBetsToWs({ isTest: true })
}

onBeforeUnmount(() => {
  resetNumberPickers()
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <!-- Title bar -->
    <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">{{ $t(`play.${currentPlayId}`) }} </span>

      <template v-if="!gameStore.isOddsGame">
        <button
          class="btn btn-ghost ml-auto mr-2 h-fit min-h-fit rounded-[100px] border border-main-400 px-[12px] py-[4px] text-[13px] font-[700] text-white hover:border-main-400"
        >
          {{ $t('numberPickerDashboard.regularBet') }}
        </button>
        <button
          class="btn btn-ghost h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
        >
          {{ $t('numberPickerDashboard.expressBet') }}
        </button>
      </template>
    </div>

    <div class="flex">
      <!-- 快選區 -->
      <ExpressPicker />

      <!-- 選號區 -->
      <div class="flex flex-col overflow-hidden rounded-br-[20px]">
        <!-- 正碼 tabs -->
        <div
          v-if="currentPlayId === 'ZHENGMA'"
          class="zhengma-tabs tabs-bordered flex items-center justify-center"
          role="tablist"
        >
          <button
            v-for="ballNumber in ZHENGMA_BALLS_COUNT"
            :key="ballNumber"
            role="tab"
            class="tab flex grow items-center justify-center font-[Montserrat] text-[13px] font-[700]"
            :class="{ 'tab-active': zhengmaBallIndex === ballNumber }"
            @click="zhengmaBallIndex = ballNumber"
          >
            {{
              $t('numberPickerDashboard.number') +
              ' ' +
              ballNumber +
              ' ' +
              $t('numberPickerDashboard.ball')
            }}
          </button>
        </div>

        <!-- 選號器組件 -->
        <NumberPickers />

        <!-- Bet Buttons -->
        <div class="flex flex-1 items-center justify-end gap-2 bg-white py-[7px] pr-4">
          <template v-if="!gameStore.isOddsGame">
            <button
              class="btn h-fit min-h-fit rounded-[100px] border-none bg-[#ACACAC] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-gray-500"
              @click="resetNumberPickers"
            >
              {{ $t('numberPickerDashboard.clear') }}
            </button>
            <button
              class="btn btn-primary h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
              @click="handlePlaceBets"
            >
              {{ $t('numberPickerDashboard.placeBet') }}
            </button>
          </template>
        </div>

        <!-- Buttons -->
        <div class="flex items-center justify-end gap-[5px] bg-bw-100 px-[15px] py-[8px]">
          <button
            class="btn h-6 min-h-fit rounded-[100px] border-none bg-[#666] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-txt-card-tit"
            @click="handleClearNumberPickers"
          >
            {{ $t('shuangmianDashboard.clearAll') }}
          </button>

          <button
            class="btn btn-primary h-6 min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
            @click="handleTestConfirmBet"
          >
            {{ $t('shuangmianDashboard.sendBets') }}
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
