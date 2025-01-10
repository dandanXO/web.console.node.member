<script setup lang="ts">
import { ref } from 'vue'

const ruleTabs = [
  { label: '六合', value: 'liuhe' },
  { label: '大樂透', value: 'daletou' },
  { label: '539', value: '539' },
  { label: '天天樂', value: 'tiantianle' },
  { label: '迦納彩', value: 'jianacai' },
  { label: '威力彩', value: 'weilicai' },
  { label: 'PC28', value: 'pc28' },
  { label: '台灣三星', value: 'taiwansanxing' },
  { label: '福彩3D', value: 'fucai3d' },
  { label: '體彩3D', value: 'ticai3d' },
]

const activeTab = ref(ruleTabs[0])

const handleClickTab = (tab: { value: string; label: string }) => {
  activeTab.value = tab
}
</script>

<template>
  <div class="flex items-center justify-between rounded-t-[20px] bg-[#363636] px-4 py-[8px]">
    <div>
      <span class="text-[14px] font-[700] leading-[23px] text-white">玩法規則</span>
      <span class="mx-1 text-[14px] font-[700] text-white">-</span>
      <span class="text-[14px] font-[700] text-main-700">{{ activeTab.label }}</span>
    </div>
    <div class="result-tabs tabs-m tabs-bordered flex items-center gap-[10px]" role="tablist">
      <button
        v-for="tab in ruleTabs"
        :key="tab.value"
        role="tab"
        class="tab text-[13px] font-[700]"
        :class="{ 'tab-active': activeTab.value === tab.value }"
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
