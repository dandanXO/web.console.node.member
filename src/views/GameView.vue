<script setup lang="ts">
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

onMounted(() => {
  // TODO: Fetch individual game info (API - 02.04), if failed then redirect to lobby
  console.log('Get game data from game id:', route.params.gameId) // FIXME: Remove console
})
</script>
<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('/src/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <div>GameNav</div>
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
