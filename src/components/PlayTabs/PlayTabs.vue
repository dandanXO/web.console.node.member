<script setup lang="ts">
import type { TabItem } from '@/types'

interface Props {
  tabList: TabItem[]
  activeTabIndex?: number
}

defineProps<Props>()

const emit = defineEmits<{
  (e: 'handleTabClick', index: number): void
}>()

const handleTabClick = (currentIndex: number) => {
  emit('handleTabClick', currentIndex)
}
</script>

<template>
  <div role="tablist" class="tabs tabs-bordered flex items-center justify-center bg-bw-50">
    <button
      v-for="(tab, index) in tabList"
      @click="() => handleTabClick(index)"
      :key="tab.id"
      class="text-card-tit tab flex grow text-[13px] font-[700]"
      :class="{ 'tab-active text-txt-card-base': activeTabIndex === index }"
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
