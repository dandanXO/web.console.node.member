<script setup lang="ts">
import { onMounted } from 'vue'

import GameNav from '@/components/GameNav'
import ScrollArea from '@/components/ScrollArea'
import { useGameStore } from '@/stores'
import PlayNav from '@/components/PlayNav'
import GameDashboards from './GameDashboards.vue'

const gameStore = useGameStore()

onMounted(() => {
  gameStore.getGameFromWs(gameStore.currentGameId)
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
