<script setup lang="ts">
import { ref } from 'vue'

export interface TabItem {
  id: number
  title: string
  value: any
}

interface Props {
  tabList: TabItem[]
  activeTabIndex?: number
  onTabClick?: (tab: TabItem) => void
}

const props = defineProps<Props>()
const activeTab = ref(props.tabList[0])

const handleTabClick = (tab: TabItem) => {
  activeTab.value = tab
  props.onTabClick?.(tab)
}
</script>

<template>
  <div role="tablist" class="bg-bw-50 tabs tabs-bordered flex items-center justify-center">
    <button
      v-for="tab in tabList"
      @click="() => handleTabClick(tab)"
      :key="tab.id"
      :class="{
        'text-card-tit tab flex grow  font-[Montserrat] text-[13px] font-[700]': true,
        'tab-active': activeTab.id === tab.id,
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
