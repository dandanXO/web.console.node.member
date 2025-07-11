<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'

import { useAuthStore, useBetStore, useGameStore, usePlayStore, useTewei3PlayStore } from '@/stores'
import PlayTabs from '@/components/PlayTabs'
import BetActions from '@/components/BetActions/'
import { padLeadingZero } from '@/utils/numbers'
import ExpressNumberPicker from '@/components/ExpressNumberPicker'
import Tewei3NumberPickers from './Tewei3NumberPickers.vue'

const authStore = useAuthStore()
const gameStore = useGameStore()
const betStore = useBetStore()
const playStore = usePlayStore()
const selfPlayStore = useTewei3PlayStore()
const { currentGameId } = storeToRefs(gameStore)

const tabIndex = ref(0)
const tewei3BallIndex = ref(0)

const handleClearNumberPickers = () => {
  selfPlayStore.resetNumberPickers()
}

const handleTestConfirmBet = () => {
  betStore.postBetsToWs({ isTest: true })
}

const tewei3Tabs = Array.from({ length: 10 }, (_, index) => ({
  id: index,
  title: padLeadingZero(index * 100, 3),
  value: index * 100,
}))

const handleTabClick = (newTabIndex: number) => {
  tabIndex.value = newTabIndex
  tewei3BallIndex.value = tewei3Tabs[newTabIndex].value
}

// 檢查是否被封牌
const validateNumberEnabled = (num: number) => {
  const numStr = padLeadingZero(num, 3)
  const playStep = selfPlayStore.playStepMap[numStr]
  return playStep ? playStep.enabled : false
}

onBeforeUnmount(() => {
  selfPlayStore.resetNumberPickers()
  selfPlayStore.updateTewei3BetAmount(0)
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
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
      <ExpressNumberPicker
        :min-number="0"
        :max-number="999"
        translation-prefix="tewei3"
        :selected-numbers-set="selfPlayStore.selectedNumbersSet"
        :toggle-selected-number="selfPlayStore.toggleSelectedNumber"
        :custom-validator="validateNumberEnabled"
      />

      <!-- 選號區 -->
      <div class="flex flex-col">
        <PlayTabs
          :activeTabIndex="tabIndex"
          :tabList="tewei3Tabs"
          @handleTabClick="handleTabClick"
        />
        <div class="flex w-full bg-bw-100 text-txt-card-tit">
          <div
            v-for="item in tewei3Tabs"
            :key="item.id"
            class="flex h-[25px] w-[94px] items-center justify-between px-[10px] font-noto-sans-tc text-[13px] font-[500]"
          >
            <div>{{ $t('tewei3.numbers') }}</div>
            <div>{{ $t('tewei3.odds') }}</div>
          </div>
        </div>
        <div class="flex-1 bg-white">
          <!-- 選號器組件 -->
          <Tewei3NumberPickers :tabIndex="tabIndex" />
        </div>

        <!-- Buttons -->
        <div class="flex justify-end rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
          <BetActions
            :hidePlaceBet="true"
            @clearAll="handleClearNumberPickers"
            @placeBet="handleTestConfirmBet"
          />
        </div>
      </div>
    </div>
  </div>
</template>
