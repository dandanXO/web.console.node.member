<script setup lang="ts">
import { useGameStore } from '@/stores'
import OddsQuancheDashboards from './OddsQuancheDashboards.vue'
import OddsTemaDashboards from './OddsTemaDashboards.vue'
import OddsZhengmaDashboards from './OddsZhengmaDashboards.vue'
import CostQuancheDashboards from './CostQuancheDashboards.vue'
import OddsBallColorDashboards from './OddsBallColorDashboards.vue'

const gameStore = useGameStore()
</script>
<template>
  <div class="w-full flex-1 overflow-auto p-[20px]">
    <!-- 賠率盤 -->
    <template v-if="gameStore.isOddsGame">
      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <OddsQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
      <OddsTemaDashboards v-if="gameStore.currentPlayId === 'TEMA'" />
      <OddsZhengmaDashboards v-if="gameStore.currentPlayId === 'ZHENGMA'" />
      <OddsBallColorDashboards v-if="gameStore.currentPlayId === 'BALLCOLOR'" />
    </template>

    <!-- 成本盤 -->
    <template v-else>
      <OddsBallColorDashboards v-if="gameStore.currentPlayId === 'BALLCOLOR'" />

      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <CostQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
    </template>
  </div>
</template>
