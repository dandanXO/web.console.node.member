<script setup lang="ts">
import { onMounted } from 'vue'

import { useGameStore } from '@/stores'
import GameNav from '@/components/GameNav'
import PlayNav from './PlayNav.vue'
import GameDashboards from './GameDashboards.vue'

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
  <div class="bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center">
    <GameNav />

    <div class="w-full overflow-auto">
      <PlayNav />
      <GameDashboards />
    </div>
  </div>
</template>
