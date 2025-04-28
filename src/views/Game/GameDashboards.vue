<script setup lang="ts">
import { useGameStore, useAuthStore } from '@/stores'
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
import OddsShengxiaoDashboards from './Shengxiao/OddsShengxiaoDashboards.vue'

const gameStore = useGameStore()
const authStore = useAuthStore()
const showShengxiao = false
</script>
<template>
  <div class="min-h-[658px] w-full flex-1 px-[20px] pb-[20px]">
    <!-- 賠率盤 -->
    <template v-if="authStore.isOddsMode">
      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <OddsQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
      <OddsTemaDashboards v-else-if="gameStore.currentPlayId === 'TEMA'" />
      <OddsZhengmaDashboards v-else-if="gameStore.currentPlayId === 'ZHENGMA'" />
      <OddsXingpengDashboards v-else-if="gameStore.currentPlayId === 'XINGPENG'" />
      <OddsTiandipengDashboards v-else-if="gameStore.currentPlayId === 'TIANDIPENG'" />
      <OddsTaihaoDashboards v-else-if="gameStore.currentPlayId === 'TAIHAO'" />
      <OddsQiuseDashboards v-else-if="gameStore.currentPlayId === 'QIUSE'" />
      <OddsTewei3Dashboards v-else-if="gameStore.currentPlayId === 'TEWEI3'" />
      <OddsDuoxuanDashboards v-else-if="gameStore.currentPlayId === 'DUOXUANBUZHONG_FUXUAN'" />
      <OddsShengxiaoDashboards
        v-else-if="gameStore.currentPlayId === 'SHENGXIAO_SHUANGMIAN' && showShengxiao"
      />
      <OddsShengxiaoDashboards
        v-else-if="gameStore.currentPlayId === 'SHENGXIAO_TEMA' && showShengxiao"
      />
      <div v-else class="text-white">Coming Soon</div>
    </template>

    <!-- 成本盤 -->
    <template v-else>
      <!-- NOTE: Use v-if for each play to have unmounted process within NumberPickerDashboard when switching plays -->
      <CostQuancheDashboards v-if="gameStore.currentPlayId === 'QUANCHE'" />
    </template>
  </div>
</template>
