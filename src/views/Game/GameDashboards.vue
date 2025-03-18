<script setup lang="ts">
import { useGameStore } from '@/stores'
import OddsQuancheDashboards from './Quanche/OddsQuancheDashboards.vue'
import CostQuancheDashboards from './Quanche/CostQuancheDashboards.vue'
import OddsTemaDashboards from './Tema/OddsTemaDashboards.vue'
import OddsZhengmaDashboards from './Zhengma/OddsZhengmaDashboards.vue'
import OddsXingpengDashboards from './Xingpeng/OddsXingpengDashboards.vue'
import OddsTiandipengDashboards from './Tiandipeng/OddsTiandipengDashboards.vue'
import OddsTaihaoDashboards from './Taihao/OddsTaihaoDashboards.vue'
import OddsQiuseDashboards from './Qiuse/OddsQiuseDashboards.vue'
import OddsDuoxuanDashboards from './Duoxuan/OddsDuoxuanDashboards.vue'
import OddsTewei3Dashboards from './Tewei3/OddsTewei3Dashboard.vue'

const gameStore = useGameStore()
</script>
<template>
  <div class="min-h-[658px] w-full flex-1 px-[20px] pb-[20px]">
    <!-- 賠率盤 -->
    <template v-if="gameStore.isOddsGame">
      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <OddsQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
      <OddsTemaDashboards v-if="gameStore.currentPlayId === 'TEMA'" />
      <OddsZhengmaDashboards v-if="gameStore.currentPlayId === 'ZHENGMA'" />
      <OddsXingpengDashboards v-if="gameStore.currentPlayId === 'XINGPENG'" />
      <OddsTiandipengDashboards v-if="gameStore.currentPlayId === 'TIANDIPENG'" />
      <OddsTaihaoDashboards v-if="gameStore.currentPlayId === 'TAIHAO'" />
      <OddsQiuseDashboards v-if="gameStore.currentPlayId === 'QIUSE'" />
      <OddsDuoxuanDashboards v-if="gameStore.currentPlayId === 'DUOXUANBUZHONG'" />
      <OddsTewei3Dashboards v-if="gameStore.currentPlayId === 'TEWEI3'" />
    </template>

    <!-- 成本盤 -->
    <template v-else>
      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <CostQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
    </template>
  </div>
</template>
