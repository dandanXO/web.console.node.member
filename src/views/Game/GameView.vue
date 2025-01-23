<script setup lang="ts">
import { onMounted } from 'vue'

import { useGameStore } from '@/stores'
import GameNav from '@/components/GameNav'
import ScrollArea from '@/components/ScrollArea'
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
  <div class="flex-1 bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center">
    <GameNav />

    <ScrollArea class="w-full">
      <PlayNav />
      <GameDashboards />
    </ScrollArea>
  </div>
</template>
