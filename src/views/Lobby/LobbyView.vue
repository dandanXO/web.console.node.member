<script setup lang="ts">
import LobbyNav from './LobbyNav.vue'
import LobbyBanner from './LobbyBanner.vue'
import LobbyGameList from './LobbyGameList.vue'
</script>

<template>
  <div class="flex w-full flex-1 flex-col items-center bg-[#e2e2e2]">
    <LobbyNav />

    <LobbyBanner />

    <LobbyGameList />
  </div>
</template>

<style scoped></style>
