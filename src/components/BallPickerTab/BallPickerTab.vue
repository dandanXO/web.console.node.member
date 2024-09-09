<script setup lang="ts">
import { ref } from 'vue'

interface TabItem {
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
  <div role="tablist" class="bg-bw-50 tabs tabs-bordered">
    <button
      v-for="tab in tabList"
      @click="() => handleTabClick(tab)"
      :key="tab.id"
      :class="{
        'text-card-tit tab  border-main-700 bg-white font-[Montserrat] text-[13px] font-[700]': true,
        'tab-active': activeTab.id === tab.id,
      }"
      role="tab"
    >
      {{ tab.title }}
    </button>
  </div>
</template>

<style lang="scss" scoped>
.tab {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom: 1px solid theme('colors.bw-100') !important;
}

.tab-active {
  border-bottom: 3px solid theme('colors.main-700') !important;
}
</style>
