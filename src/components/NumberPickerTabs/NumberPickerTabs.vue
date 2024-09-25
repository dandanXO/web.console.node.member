<script setup lang="ts">
import { ref } from 'vue'
import type { TabItem } from '@/types'

interface Props {
  tabList: TabItem[]
}

const activeTabIndex = defineModel<number>()
defineProps<Props>()

const handleTabClick = (currentIndex: number) => {
  activeTabIndex.value = currentIndex
}
</script>

<template>
  <div role="tablist" class="bg-bw-50 tabs tabs-bordered flex items-center justify-center">
    <button
      v-for="(tab, index) in tabList"
      @click="() => handleTabClick(index)"
      :key="tab.id"
      :class="{
        'text-card-tit tab flex grow  font-[Montserrat] text-[13px] font-[700]': true,
        'tab-active': activeTabIndex === index,
      }"
      role="tab"
    >
      {{ tab.title }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.tabs-bordered {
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
