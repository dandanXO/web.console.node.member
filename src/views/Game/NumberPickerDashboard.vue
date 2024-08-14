<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useAuthStore, useGameStore } from '@/stores'
import { UserCategory } from '@/types'
import ExpressPicker from './ExpressPicker.vue'
import NumberPickers from './NumberPickers.vue'

const authStore = useAuthStore()
const gameStore = useGameStore()
const { resetNumberPickers, placeNumberPickerBets } = gameStore
const { currentGameId, currentPlayId } = storeToRefs(gameStore)

const handleClearNumberPickers = () => {
  resetNumberPickers()
}

const handlePlaceBets = () => {
  placeNumberPickerBets()
}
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

      <template v-if="authStore.userInfo?.category === UserCategory.credit">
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
      <div class="flex flex-col">
        <!-- TODO: 正碼 tab component (SL-249) -->

        <!-- 選號器組件 -->
        <NumberPickers />

        <!-- Bet Buttons -->
        <div
          class="flex items-center justify-end gap-2 rounded-br-[20px] bg-[#D7D7D7] py-[7px] pr-4"
        >
          <button
            class="btn h-fit min-h-fit rounded-[100px] border-none bg-[#ACACAC] px-[12px] py-[4px] text-[13px] font-[700] text-white hover:bg-gray-500"
            @click="handleClearNumberPickers"
          >
            {{ $t('numberPickerDashboard.clear') }}
          </button>
          <button
            class="btn btn-primary h-fit min-h-fit rounded-[100px] px-[12px] py-[4px] text-[13px] font-[700] text-white"
            @click="handlePlaceBets"
          >
            {{ $t('numberPickerDashboard.placeBet') }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
