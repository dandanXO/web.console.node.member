<script setup lang="ts">
import GameCard from './GameCard.vue'
import { MOCK_GAMES } from '@/utils/constants'

// TODO: Fetch games from API then remove MOCK_GAMES
</script>

<template>
  <div
    class="mb-5 grid w-full grid-cols-[repeat(auto-fit,minmax(354px,max-content))] justify-center gap-[30px] px-5"
  >
    <GameCard v-for="game in MOCK_GAMES" :key="game.id" :game="game" />
  </div>
</template>

<style scoped></style>
