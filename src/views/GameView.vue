<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

import GameNav from '@/components/GameNav'
import GameMenu from '@/components/GameMenu'
import BallPickerDashboard from '@/components/BallPickerDashboard'
import { useGameStore } from '@/stores'

const route = useRoute()
const { updateCurrentGameInfo } = useGameStore()

const updateGameInfo = async () => {
  if (route.params.gameId) {
    // FIXME: Remove console
    console.log('Get game data from game id:', route.params.gameId)
    await updateCurrentGameInfo(`${route.params.gameId}`)
  } else {
    // TODO: Redirect to lobby when there's no gameId in url params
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
    <BallPickerDashboard />
  </div>
</template>
