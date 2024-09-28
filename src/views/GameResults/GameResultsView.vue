<script setup lang="ts">
import GameNav from '@/components/GameNav'
import GameResults from './GameResults.vue'
</script>
<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <GameNav />
    <GameResults />
  </div>
</template>
