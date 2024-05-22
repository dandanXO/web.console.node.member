<script setup lang="ts">
import { onMounted } from 'vue'

import GameNav from '@/components/GameNav'
import GameMenu from '@/components/GameMenu'
import GameDashboards from '@/components/GameDashboards'
import { useGameStore } from '@/stores'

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
