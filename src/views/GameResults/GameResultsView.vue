<script setup lang="ts">
import GameNav from '@/components/GameNav'
import ResultList from './ResultList.vue'
import GameCard from '@/components/GameCard'
</script>
<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <GameNav />
    <ResultList />
  </div>
</template>
