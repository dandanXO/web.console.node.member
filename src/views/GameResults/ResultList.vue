<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

import { useGameStore } from '@/stores'
import FilterNav from '@/components/FilterNav'

const gameStore = useGameStore()
const { t } = useI18n()

const handleChangeTab = (tab: { label: string; value: string }) => {
  activeTab.value = tab.value
}

const handleFilterClick = () => {
  console.log('filter')
}
</script>

<template>
  <div class="w-full flex-1 p-[20px]">
    <div class="card flex-1">
      <!-- Header Section -->
      <!-- NOTE: var(--rounded-box) from daisyUI card border radius -->
      <FilterNav
        :title="t('gameResults.results')"
        :onTabChange="handleChangeTab"
        :onFilterClick="handleFilterClick"
      />
    </div>
  </div>
</template>
@/components/FilterNav
