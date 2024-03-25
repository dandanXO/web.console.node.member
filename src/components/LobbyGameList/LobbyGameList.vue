<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { MOCK_GAMES } from '@/utils/constants'

// TODO: Fetch games from API then remove MOCK_GAMES
</script>

<template>
  <div class="text-txt-cardtit flex">
    <div v-for="game in MOCK_GAMES" :key="game.id">
      <RouterLink :to="`/${game.gametype_id}`">{{ game.name }}</RouterLink>
    </div>
  </div>
</template>

<style scoped></style>
