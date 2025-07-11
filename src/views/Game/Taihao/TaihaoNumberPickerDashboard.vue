<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { onBeforeUnmount } from 'vue'

import { useAuthStore, useBetStore, useGameStore, usePlayStore, useTaihaoPlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'
import BetActions from '@/components/BetActions/'
import ExpressPicker from '../ExpressPicker.vue'
import ExpressNumberPicker from '@/components/ExpressNumberPicker'
import TaihaoNumberPickers from './TaihaoNumberPickers.vue'

const authStore = useAuthStore()
const playStore = usePlayStore()
const betStore = useBetStore()
const selfPlayStore = useTaihaoPlayStore()
const gameStore = useGameStore()
const { currentGameId } = storeToRefs(gameStore)

const handleClearNumberPickers = () => {
  selfPlayStore.resetNumberPickers()
}

const handleTestConfirmBet = () => {
  betStore.postBetsToWs({ isTest: true })
}

const handleQuickSelect = (numbers: number[]) => {
  if (selfPlayStore.hasSelectedNumbers(numbers)) {
    selfPlayStore.clearSelectedNumbers(numbers)
  } else {
    selfPlayStore.addSelectedNumbers(numbers)
  }
}

// 檢查是否被封牌
const validateNumberEnabled = (num: number) => {
  const numStr = padLeadingZero(num, 2)
  const playStep = selfPlayStore.playStepMap[numStr]
  return playStep ? playStep.enabled : false
}

onBeforeUnmount(() => {
  selfPlayStore.resetNumberPickers()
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
      <span class="text-[14px] font-[700] text-main-700">
        {{ $t(`play.${playStore.currentMainPlayId}`) }}
      </span>

      <template v-if="!authStore.isOddsMode">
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
      <div class="flex flex-col">
        <!-- 快速輸入 -->
        <ExpressNumberPicker
          :min-number="0"
          :max-number="99"
          translation-prefix="taihao"
          :selected-numbers-set="selfPlayStore.selectedNumbersSet"
          :toggle-selected-number="selfPlayStore.toggleSelectedNumber"
          :custom-validator="validateNumberEnabled"
        />

        <!-- 其他快選功能 (ExpressPicker without quickInput) -->
        <div class="flex-1 overflow-hidden rounded-bl-[20px]">
          <ExpressPicker
            :feature-flags-override="{
              quickInput: false,
              lineSelect: true,
              onesSelectHr: false,
              zodiacSelect: false,
              zodiacSelectHr: false,
              quickSelect: false,
              quickSelectHr: false,
              sumSelect: false,
              addBets: false,
            }"
            @quick-select="handleQuickSelect"
          />
        </div>
      </div>

      <!-- 選號區 -->
      <div class="flex flex-col">
        <div class="flex-1 bg-white">
          <!-- 選號器組件 -->
          <TaihaoNumberPickers />
        </div>

        <!-- Buttons -->
        <div class="flex justify-end rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
          <BetActions @clearAll="handleClearNumberPickers" @placeBet="handleTestConfirmBet" />
        </div>
      </div>
    </div>
  </div>
</template>
