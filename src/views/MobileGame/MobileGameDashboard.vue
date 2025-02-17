<script setup lang="ts">
import { watch } from 'vue'

import { useGameStore } from '@/stores'
import MobileQuancheDashboard from './MobileQuanche/MobileQuancheDashboard.vue'
import MobileTemaDashboard from './MobileTema/MobileTemaDashboard.vue'
import MobileXingpengDashboard from './MobileXingpeng/MobileXingpengDashboard.vue'
import MobileTiandipengDashboard from './MobileTiandipeng/MobileTiandipengDashboard.vue'
import MobileZhengmaDashboard from './MobileZhengma/MobileZhengmaDashboard.vue'
import MobileQiuseDashboard from './MobileQiuse/MobileQiuseDashboard.vue'
import MobileTaihaoDashboard from './MobileTaihao/MobileTaihaoDashboard.vue'
import MobileBuzhongDashboard from './MobileBuzhong/MobileBuzhongDashboard.vue'

const gameStore = useGameStore()

watch(
  () => gameStore.currentPlayId,
  () => {
    gameStore.clearSelectedNumbers()
    gameStore.clearNumberPickerBets()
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
  <MobileBuzhongDashboard
    v-else-if="['BUZHONG_FUXUAN', 'BUZHONG_DUOZU'].includes(gameStore.currentPlayId)"
  />
  <span v-else class="text-white">Coming soon</span>
</template>
