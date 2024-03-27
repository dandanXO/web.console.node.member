<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
</script>
<template>
  <div class="flex-1 bg-[url('/src/assets/images/game-bg.jpeg')] bg-cover bg-center">
    <h1>Game type: {{ $t(`games.${route.params.gameId}`) }}</h1>
  </div>
</template>
