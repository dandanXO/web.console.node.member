<script setup lang="ts">
import { onMounted } from 'vue'

import { useGameStore } from '@/stores'
import GameNav from './GameNav.vue'
import GameMenu from './GameMenu.vue'
import GameDashboards from './GameDashboards.vue'

const gameStore = useGameStore()

const updateGameInfo = async () => {
  if (gameStore.currentGameId) {
    gameStore.subscribeGamesFromWs([{ id: gameStore.currentGameId }])
  } else {
    // TODO: Redirect to lobby or show error when there's no gameId in url params
  }
}

onMounted(() => {
  updateGameInfo()
})
</script>
<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('/src/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <GameNav />
    <GameMenu />
    <GameDashboards />
  </div>
</template>
