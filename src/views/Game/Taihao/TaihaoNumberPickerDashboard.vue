<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { storeToRefs } from 'pinia'
import { ref, watch, onBeforeUnmount } from 'vue'

import { useAuthStore, useGameStore } from '@/stores'
import { ZHENGMA_BALLS_COUNT } from '@/utils/constants'
import BetActions from '@/components/BetActions/'
import ExpressPicker from '../ExpressPicker.vue'
import TaihaoNumberPickers from './TaihaoNumberPickers.vue'

const { t } = useI18n()
const authStore = useAuthStore()
const gameStore = useGameStore()
const { resetNumberPickers, postCurrentBetsToWs } = gameStore
const { currentGameId, currentPlayId, zhengmaBallIndex } = storeToRefs(gameStore)

const tabIndex = ref(0)

const handleClearNumberPickers = () => {
  resetNumberPickers()
}

const handleTestConfirmBet = () => {
  postCurrentBetsToWs({ isTest: true })
}

const zhengmaTabs = Array.from({ length: ZHENGMA_BALLS_COUNT }, (_, index) => ({
  id: index,
  title: t('numberPickerDashboard.nthBall', { number: index + 1 }),
  value: (index + 1).toString(),
}))

watch(tabIndex, (newTabIndex) => {
  zhengmaBallIndex.value = zhengmaTabs[newTabIndex].value
})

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
      <ExpressPicker
        :feature-flags-override="{
          quickInput: true,
          lineSelect: true,
          onesSelectHr: false,
          zodiacSelect: false,
          zodiacSelectHr: false,
          quickSelect: false,
          quickSelectHr: false,
          sumSelect: false,
          addBets: false,
        }"
      />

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
