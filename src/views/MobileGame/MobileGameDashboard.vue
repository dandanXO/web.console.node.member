<script setup lang="ts">
import { watch } from 'vue'

import { useBetStore, useGameStore, usePlayStore } from '@/stores'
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
const betStore = useBetStore()

watch(
  () => playStore.currentMainPlayId,
  () => {
    gameStore.resetNumberPickers() // TODO: remove later
    betStore.clearDanmaBetsMap()
  },
)
</script>

<template>
  <MobileQuancheDashboard v-if="playStore.currentMainPlayId === 'QUANCHE'" />
  <MobileTemaDashboard v-else-if="playStore.currentMainPlayId === 'TEMA'" />
  <MobileXingpengDashboard v-else-if="playStore.currentMainPlayId === 'XINGPENG'" />
  <MobileTiandipengDashboard v-else-if="playStore.currentMainPlayId === 'TIANDIPENG'" />
  <MobileZhengmaDashboard v-else-if="playStore.currentMainPlayId === 'ZHENGMA'" />
  <MobileQiuseDashboard v-else-if="playStore.currentMainPlayId === 'QIUSE'" />
  <MobileTaihaoDashboard v-else-if="playStore.currentMainPlayId === 'TAIHAO'" />
  <MobileTewei3Dashboard v-else-if="playStore.currentMainPlayId === 'TEWEI3'" />
  <MobileDuoxuanDashboard v-else-if="duoxuanPlayNav.includes(playStore.currentMainPlayId)" />
  <span v-else class="text-white">Coming soon</span>
</template>
