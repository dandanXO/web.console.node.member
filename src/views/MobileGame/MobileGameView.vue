<script setup lang="ts">
import { onMounted } from 'vue'

import { useGameStore } from '@/stores'
import MobileGameNavbar from './MobileGameNavbar.vue'
import MobileGameMarquee from './MobileGameMarquee.vue'
import MobileSpanResultsSwitcher from './MobileSpanResultsSwitcher.vue'
import MobilePlayNavbar from './MobilePlayNavbar.vue'
import MobileGameDashboard from './MobileGameDashboard.vue'

const gameStore = useGameStore()

const updateGameData = () => {
  if (gameStore.currentGameId) {
    gameStore.subscribeGamesFromWs([{ id: gameStore.currentGameId }])
  } else {
    // TODO: Redirect to lobby or show error when there's no gameId in url params
  }
}

onMounted(() => {
  updateGameData()
})
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar />
    <MobileGameMarquee />
    <MobileSpanResultsSwitcher />

    <div
      class="w-full flex-1 overflow-y-auto pb-16"
      :class="{ '!pb-24': gameStore.currentPlayId === 'XINGPENG' }"
    >
      <MobilePlayNavbar />
      <MobileGameDashboard />
    </div>
  </div>
</template>
