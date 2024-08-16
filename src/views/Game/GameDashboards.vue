<script setup lang="ts">
import { useGameStore } from '@/stores'
import CashQuancheDashboards from './CashQuancheDashboards.vue'
import CashTemaDashboards from './CashTemaDashboards.vue'
import CashZhengmaDashboards from './CashZhengmaDashboards.vue'
import CreditQuancheDashboards from './CreditQuancheDashboards.vue'

const gameStore = useGameStore()
</script>
<template>
  <div class="w-full flex-1 overflow-auto p-[20px]">
    <!-- 現金版 -->
    <template v-if="gameStore.isCashGame">
      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <CashQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
      <CashTemaDashboards v-if="gameStore.currentPlayId === 'TEMA'" />
      <CashZhengmaDashboards v-if="gameStore.currentPlayId === 'ZHENGMA'" />
    </template>

    <!-- 信用版 -->
    <template v-else>
      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <CreditQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
    </template>
  </div>
</template>
