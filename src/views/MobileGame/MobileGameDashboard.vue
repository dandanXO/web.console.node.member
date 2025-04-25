<script setup lang="ts">
import { watch } from 'vue'

import { useGameStore, usePlayStore } from '@/stores'
import { duoxuanPlayNav } from '@/utils/constants'
import MobileQuancheDashboard from './MobileQuanche/MobileQuancheDashboard.vue'
import MobileTemaDashboard from './MobileTema/MobileTemaDashboard.vue'
import MobileXingpengDashboard from './MobileXingpeng/MobileXingpengDashboard.vue'
import MobileTiandipengDashboard from './MobileTiandipeng/MobileTiandipengDashboard.vue'
import MobileZhengmaDashboard from './MobileZhengma/MobileZhengmaDashboard.vue'
import MobileQiuseDashboard from './MobileQiuse/MobileQiuseDashboard.vue'
import MobileTaihaoDashboard from './MobileTaihao/MobileTaihaoDashboard.vue'
import MobileDuoxuanDashboard from './MobileDuoxuan/MobileDuoxuanDashboard.vue'
import MobileTewei3Dashboard from './MobileTewei3/MobileTewei3Dashboard.vue'

const playStore = usePlayStore()
const gameStore = useGameStore()

watch(
  () => playStore.currentPlayId,
  () => {
    gameStore.resetNumberPickers()
  },
)
</script>

<template>
  <MobileQuancheDashboard v-if="playStore.currentPlayId === 'QUANCHE'" />
  <MobileTemaDashboard v-else-if="playStore.currentPlayId === 'TEMA'" />
  <MobileXingpengDashboard v-else-if="playStore.currentPlayId === 'XINGPENG'" />
  <MobileTiandipengDashboard v-else-if="playStore.currentPlayId === 'TIANDIPENG'" />
  <MobileZhengmaDashboard v-else-if="playStore.currentPlayId === 'ZHENGMA'" />
  <MobileQiuseDashboard v-else-if="playStore.currentPlayId === 'QIUSE'" />
  <MobileTaihaoDashboard v-else-if="playStore.currentPlayId === 'TAIHAO'" />
  <MobileTewei3Dashboard v-else-if="playStore.currentPlayId === 'TEWEI3'" />
  <MobileDuoxuanDashboard v-else-if="duoxuanPlayNav.includes(playStore.currentPlayId)" />
  <span v-else class="text-white">Coming soon</span>
</template>
