<script setup lang="ts">
import { onMounted } from 'vue'

import GameNav from '@/components/GameNav'
import ScrollArea from '@/components/ScrollArea'
import { useGameStore, usePlayStore } from '@/stores'
import PlayNav from '@/components/PlayNav'
import GameDashboards from './GameDashboards.vue'

const gameStore = useGameStore()
const playStore = usePlayStore()

onMounted(() => {
  gameStore.getGameFromWs(gameStore.currentGameId)
  playStore.getGameStepOfPlay({
    gameId: gameStore.currentGameId,
    playId: playStore.currentDetailPlayId,
  })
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
