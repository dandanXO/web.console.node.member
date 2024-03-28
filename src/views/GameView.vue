<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

import GameNav from '@/components/GameNav'
import { getGameInfo } from '@/api'

const route = useRoute()

const updateGameInfo = async () => {
  if (route.params.gameId) {
    try {
      // FIXME: Remove console
      console.log('Get game data from game id:', route.params.gameId)

      // TODO: Fetch individual game info (API - 02.04), if failed then redirect to lobby
      // const res = await getGameInfo(`${route.params.gameId}`)
    } catch (err) {
      // TODO: Redirect to lobby when failed to fetch game info
    }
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
    <div>GameMenu</div>

    <!-- Game content -->
    <!-- FIXME: Remove bg -->
    <div class="flex flex-1 gap-5 bg-red-600">
      <!-- FIXME: Remove later -->
      <h1>Game type: {{ $t(`games.${route.params.gameId}`) }}</h1>

      <div>收單區</div>
      <div>快選區</div>
      <div>選球器組件</div>
      <div>包牌區</div>
    </div>
  </div>
</template>
