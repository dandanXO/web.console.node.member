<script setup lang="ts">
import { onMounted } from 'vue'

import GameCard from './GameCard.vue'
import { useGameStore } from '@/stores'

const gameStore = useGameStore()

onMounted(() => {
  gameStore.getGamesFromWs()
})
</script>

<template>
  <div
    class="mb-5 grid w-full grid-cols-[repeat(auto-fit,minmax(354px,max-content))] justify-center gap-[30px] px-5"
  >
    <GameCard v-for="gameInfo in gameStore.gameInfoList" :key="gameInfo.id" :game-info="gameInfo" />
  </div>
</template>

<style scoped></style>
