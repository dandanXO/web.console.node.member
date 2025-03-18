<script setup lang="ts">
import { watch } from 'vue'

import { useGameStore } from '@/stores'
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

const gameStore = useGameStore()

watch(
  () => gameStore.currentPlayId,
  () => {
    gameStore.resetNumberPickers()
  },
)
</script>

<template>
  <MobileQuancheDashboard v-if="gameStore.currentPlayId === 'QUANCHE'" />
  <MobileTemaDashboard v-else-if="gameStore.currentPlayId === 'TEMA'" />
  <MobileXingpengDashboard v-else-if="gameStore.currentPlayId === 'XINGPENG'" />
  <MobileTiandipengDashboard v-else-if="gameStore.currentPlayId === 'TIANDIPENG'" />
  <MobileZhengmaDashboard v-else-if="gameStore.currentPlayId === 'ZHENGMA'" />
  <MobileQiuseDashboard v-else-if="gameStore.currentPlayId === 'QIUSE'" />
  <MobileTaihaoDashboard v-else-if="gameStore.currentPlayId === 'TAIHAO'" />
  <MobileTewei3Dashboard v-else-if="gameStore.currentPlayId === 'TEWEI3'" />
  <MobileDuoxuanDashboard v-else-if="duoxuanPlayNav.includes(gameStore.currentPlayId)" />
  <span v-else class="text-white">Coming soon</span>
</template>
