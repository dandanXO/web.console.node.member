<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'

import { useGameStore, useAuthStore, usePlayStore } from '@/stores'
import PlayTabs from '@/components/PlayTabs'
import BetActions from '@/components/BetActions/'
import ShengxiaoPickers from './ShengxiaoPickers.vue'
import type { ShengxiaoShuangmianPlayType, ShengxiaoTemaPlayType } from '@/types/play'

const { t } = useI18n()
const gameStore = useGameStore()
const authStore = useAuthStore()
const playStore = usePlayStore()
const { currentGameId } = storeToRefs(gameStore)
const { clearShengxiaoBets } = gameStore

const tabIndex = ref(0)

const shengxiaoShuangmianTypes: ShengxiaoShuangmianPlayType[] = [
  'TEMA',
  '1stBALL',
  '2ndBALL',
  '3rdBALL',
  '4thBALL',
  '5thBALL',
  '6thBALL',
  'ONE_TO_SIX_BALL',
  'PINGTEYIXIAO',
  'YIXIAOBUZHONG',
]

const shengxiaoTemaTypes: ShengxiaoTemaPlayType[] = [
  'ERXIAO',
  'SANXIAO',
  'SIXIAO',
  'WUXIAO',
  'LIUXIAO',
]

const currentPlayTypeToRender = computed(() => {
  if (playStore.currentMainPlayId === 'SHENGXIAO_TEMA') {
    return shengxiaoTemaTypes
  }
  return shengxiaoShuangmianTypes
})

const shengxiaoTabs = computed(() =>
  currentPlayTypeToRender.value.map((type, index) => ({
    id: index,
    title: t(`shengxiao.${type}`),
    value: type,
  })),
)

const handleClearShengxiaoBets = () => {
  clearShengxiaoBets()
}

const handleTestConfirmBet = () => {
  // postCurrentBetsToWs({ isTest: true })
}

const handleTabClick = (index: number) => {
  clearShengxiaoBets()
  tabIndex.value = index
}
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

    <div class="flex flex-col">
      <PlayTabs
        :activeTabIndex="tabIndex"
        :tabList="shengxiaoTabs"
        @handleTabClick="handleTabClick"
      />
      <ShengxiaoPickers />
    </div>
    <div class="flex justify-end rounded-bl-[20px] rounded-br-[20px] bg-bw-100 px-[15px] py-[8px]">
      <BetActions @clearAll="handleClearShengxiaoBets" @placeBet="handleTestConfirmBet" />
    </div>
  </div>
</template>
