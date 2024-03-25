<script setup lang="ts">
import GameCard from './GameCard.vue'
import { MOCK_GAMES } from '@/utils/constants'

// TODO: Fetch games from API then remove MOCK_GAMES
</script>

<template>
  <div class="mb-5 flex flex-wrap justify-center gap-[30px] px-5">
    <div v-for="game in MOCK_GAMES" :key="game.id">
      <GameCard :game="game" />
    </div>
  </div>
</template>

<style scoped></style>
