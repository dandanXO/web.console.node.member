<script setup lang="ts">
import { useAuthStore, usePlayStore } from '@/stores'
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

const playStore = usePlayStore()
const authStore = useAuthStore()
const showShengxiao = false
const duoxuanPlayIds = ['DUOXUANBUZHONG_FUXUAN', 'DUOXUANBUZHONG_DUOZU']
</script>
<template>
  <div class="min-h-[658px] w-full flex-1 px-[20px] pb-[20px]">
    <!-- 賠率盤 -->
    <template v-if="authStore.isOddsMode">
      <!-- NOTE: Use v-if for each play's SFC to have unmounted process when switching plays -->
      <OddsQuancheDashboards v-if="playStore.currentMainPlayId === 'QUANCHE'" />
      <OddsTemaDashboards v-else-if="playStore.currentMainPlayId === 'TEMA'" />
      <OddsZhengmaDashboards v-else-if="playStore.currentMainPlayId === 'ZHENGMA'" />
      <OddsXingpengDashboards v-else-if="playStore.currentMainPlayId === 'XINGPENG'" />
      <OddsTiandipengDashboards v-else-if="playStore.currentMainPlayId === 'TIANDIPENG'" />
      <OddsTaihaoDashboards v-else-if="playStore.currentMainPlayId === 'TAIHAO'" />
      <OddsQiuseDashboards v-else-if="playStore.currentMainPlayId === 'QIUSE'" />
      <OddsTewei3Dashboards v-else-if="playStore.currentMainPlayId === 'TEWEI3'" />
      <OddsDuoxuanDashboards v-else-if="duoxuanPlayIds.includes(playStore.currentMainPlayId)" />
      <OddsShengxiaoDashboards
        v-else-if="playStore.currentMainPlayId === 'SHENGXIAO_SHUANGMIAN' && showShengxiao"
      />
      <OddsShengxiaoDashboards
        v-else-if="playStore.currentMainPlayId === 'SHENGXIAO_TEMA' && showShengxiao"
      />
      <div v-else class="text-white">Coming Soon</div>
    </template>

    <!-- 成本盤 -->
    <template v-else>
      <!-- NOTE: Use v-if for each play's SFC to have unmounted process when switching plays -->
      <CostQuancheDashboards v-if="playStore.currentMainPlayId === 'QUANCHE'" />
    </template>
  </div>
</template>
