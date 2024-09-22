<script setup lang="ts">
import { ref, watch, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'

import { useGameStore } from '@/stores'
import { ZHENGMA_BALLS_COUNT } from '@/utils/constants'
import GameCard from '@/components/GameCard/GameCard.vue'
import ExpressPicker from './ExpressPicker.vue'
import NumberPickers from './NumberPickers.vue'
import NumberPickerTabs from '@/components/NumberPickerTabs'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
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
  value: index + 1,
}))

watch(tabIndex, (newTabIndex) => {
  zhengmaBallIndex.value = zhengmaTabs[newTabIndex].value
})

onBeforeUnmount(() => {
  resetNumberPickers()
})
</script>
<template>
  <GameCard>
    <template #headerContent>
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
    </template>

    <template #bodyContent>
      <!-- 快選區 -->
      <ExpressPicker />

      <!-- 選號區 -->
      <div class="flex flex-col">
        <!-- 正碼 tabs -->

        <NumberPickerTabs
          v-if="currentPlayId === 'ZHENGMA'"
          v-model="tabIndex"
          :tabList="zhengmaTabs"
        />
        <div class="flex-1 bg-white">
          <!-- 選號器組件 -->
          <NumberPickers />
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
    </template>
  </GameCard>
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
