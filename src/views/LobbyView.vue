<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <div class="flex flex-1 flex-col items-center">
    <h1>Lobby</h1>
    <nav>
      <RouterLink to="/game-1">Game 1</RouterLink>
      <RouterLink to="/game-2">Game 2</RouterLink>
      <RouterLink to="/game-3">Game 3</RouterLink>
    </nav>
  </div>
</template>

<style scoped></style>
