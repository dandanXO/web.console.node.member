<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores'
import { BallColorType } from '@/types'
import BallColorGroupBox from './BallColorGroupBox.vue'

const tabs = [
  { id: 1, ballNumber: 0 },
  { id: 2, ballNumber: 1 },
  { id: 3, ballNumber: 2 },
  { id: 4, ballNumber: 3 },
  { id: 5, ballNumber: 4 },
  { id: 6, ballNumber: 5 },
  { id: 7, ballNumber: 6 },
]

const gameStore = useGameStore()
const { clearBallColorBets } = gameStore
const { currentGameId, currentPlayId } = storeToRefs(gameStore)
const activeTab = ref(tabs[0])

const handleTabClick = (tab: (typeof tabs)[number]) => {
  activeTab.value = tab
}

onBeforeUnmount(() => {
  clearBallColorBets()
})
</script>
<template>
  <div class="font-noto-sans-tc text-txt-base">
    <div class="flex items-center justify-start rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
      <span class="text-[14px] font-[700] leading-[23px] text-white">
        {{ $t(`games.${currentGameId}`) }}
      </span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">{{ $t(`play.${currentPlayId}`) }} </span>
    </div>
    <div class="flex">
      <div class="flex flex-col">
        <div role="tablist" class="bg-bw-50 tabs tabs-bordered">
          <a
            v-for="tab in tabs"
            @click="handleTabClick(tab)"
            :key="tab.id"
            :class="{
              'tab-active border-b-[5px] border-main-700 bg-white text-txt-card-tit':
                activeTab.id === tab.id,
            }"
            role="tab"
            class="custom-tab tab border-b-[5px] font-bold text-txt-card-base"
          >
            {{
              tab.ballNumber === 0
                ? $t('ballColor.tema')
                : $t('ballColor.nthBall', { number: tab.ballNumber })
            }}
          </a>
        </div>
        <div class="flex gap-4 rounded-b-[20px] bg-white px-8 pb-12 pt-8">
          <BallColorGroupBox :ballColor="BallColorType.blue" :ballNumber="activeTab.ballNumber" />
          <BallColorGroupBox :ballColor="BallColorType.red" :ballNumber="activeTab.ballNumber" />
          <BallColorGroupBox :ballColor="BallColorType.green" :ballNumber="activeTab.ballNumber" />
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.tab {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom: 2px solid theme('colors.bw-100') !important;
}

.tab-active {
  border-bottom: 4px solid theme('colors.main-700') !important;
}
</style>
