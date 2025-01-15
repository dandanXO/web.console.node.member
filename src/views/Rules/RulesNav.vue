<script setup lang="ts">
import { ref, watch } from 'vue'

import type { GameTypeId } from '@/types'
import { gameTypeIdTitleMap } from '@/utils/constants'
import { useGameStore } from '@/stores'

const ruleTabs: { label: string; value: GameTypeId }[] = [
  { label: gameTypeIdTitleMap.LOTTOSIX, value: 'LOTTOSIX' },
  { label: gameTypeIdTitleMap.LOTTO649, value: 'LOTTO649' },
  { label: gameTypeIdTitleMap.LOTTO539, value: 'LOTTO539' },
  { label: gameTypeIdTitleMap.LOTTOCA5, value: 'LOTTOCA5' },
  { label: gameTypeIdTitleMap.SYUANRD, value: 'SYUANRD' },
  { label: gameTypeIdTitleMap.LOTTO638, value: 'LOTTO638' },
]

const gameStore = useGameStore()
const activeTab = ref(ruleTabs.find((tab) => tab.value === gameStore.currentGameId))

const handleClickTab = (tab: { value: GameTypeId; label: string }) => {
  activeTab.value = tab
}

watch(
  () => gameStore.currentGameId,
  (newGameId) => {
    activeTab.value = ruleTabs.find((tab) => tab.value === newGameId)
  },
)
</script>

<template>
  <div class="flex items-center justify-between rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
    <div>
      <span class="text-[14px] font-[700] leading-[23px] text-white">玩法規則</span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">{{ activeTab?.label }}</span>
    </div>
    <div class="result-tabs tabs-m tabs-bordered flex items-center gap-[10px]" role="tablist">
      <button
        v-for="tab in ruleTabs"
        :key="tab.value"
        role="tab"
        class="tab text-[13px] font-[700]"
        :class="{ 'tab-active': activeTab?.value === tab.value }"
        @click="() => handleClickTab(tab)"
      >
        {{ tab.label }}
      </button>
    </div>
  </div>
</template>

<style lang="scss">
.result-tabs {
  &.tabs-bordered {
    & > button.tab {
      border-color: transparent;
      color: theme('colors.bw-200');
      border-bottom-width: 2px;
    }
  }

  & > button.tab.tab-active {
    color: white !important;
    border-color: theme('colors.main-400') !important;
    border-radius: 0;
  }
}
</style>
