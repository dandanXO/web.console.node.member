<script setup lang="ts">
import { RouterLink } from 'vue-router'

import LobbyNav from '@/components/LobbyNav'
import LobbyBanner from '@/components/LobbyBanner'
</script>

<template>
  <div class="flex w-screen flex-1 flex-col items-center bg-[#e2e2e2]">
    <LobbyNav />

    <LobbyBanner />

    <!-- TODO: Add GameList SFC -->
    <nav>
      <RouterLink to="/game-1">Game 1</RouterLink>
      <RouterLink to="/game-2">Game 2</RouterLink>
      <RouterLink to="/game-3">Game 3</RouterLink>
    </nav>
  </div>
</template>

<style scoped></style>
