<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { storeToRefs } from 'pinia'
import { useGameStore } from '@/stores'
import { BallColorType } from '@/types'
import BallColorGroupBox from './BallColorGroupBox.vue'
import BallPickerTab from '@/components/BallPickerTab'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const tabs = [
  { id: 1, title: t('ballColor.tema'), value: 0 },
  { id: 2, title: t('ballColor.nthBall', { number: 1 }), value: 1 },
  { id: 3, title: t('ballColor.nthBall', { number: 2 }), value: 2 },
  { id: 4, title: t('ballColor.nthBall', { number: 3 }), value: 3 },
  { id: 5, title: t('ballColor.nthBall', { number: 4 }), value: 4 },
  { id: 6, title: t('ballColor.nthBall', { number: 5 }), value: 5 },
  { id: 7, title: t('ballColor.nthBall', { number: 6 }), value: 6 },
]

const gameStore = useGameStore()
const { clearBallColorBets } = gameStore
const { currentGameId, currentPlayId } = storeToRefs(gameStore)
const ballIndex = ref(1)

const handleTabClick = (tab: (typeof tabs)[number]) => {
  ballIndex.value = tab.value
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
        <BallPickerTab :tabList="tabs" :activeTabIndex="0" :onTabClick="handleTabClick" />
        <div class="flex gap-4 rounded-b-[20px] bg-white px-8 pb-12 pt-8">
          <BallColorGroupBox :ballColor="BallColorType.blue" :ballNumber="ballIndex" />
          <BallColorGroupBox :ballColor="BallColorType.red" :ballNumber="ballIndex" />
          <BallColorGroupBox :ballColor="BallColorType.green" :ballNumber="ballIndex" />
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
