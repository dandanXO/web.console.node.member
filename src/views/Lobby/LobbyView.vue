<script setup lang="ts">
import LobbyNav from '@/components/LobbyNav'

import LobbyBanner from './LobbyBanner.vue'
import LobbyGameList from './LobbyGameList.vue'
</script>

<template>
  <div class="lobby-bg flex w-full flex-1 flex-col items-center">
    <LobbyNav />

    <LobbyBanner />

    <LobbyGameList />
  </div>
</template>

<style scoped>
.lobby-bg {
  background:
    linear-gradient(0deg, rgba(226, 226, 226, 0.75) 0%, rgba(226, 226, 226, 0.75) 100%),
    url('@/assets/images/lobby-bg.jpeg') lightgray 50% / cover no-repeat;
}
</style>
