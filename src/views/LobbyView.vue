<script setup lang="ts">
import LobbyNav from '@/components/LobbyNav'
import LobbyBanner from '@/components/LobbyBanner'
import LobbyGameList from '@/components/LobbyGameList'
</script>

<template>
  <div class="flex w-screen flex-1 flex-col items-center bg-[#e2e2e2]">
    <LobbyNav />

    <LobbyBanner />

    <LobbyGameList />
  </div>
</template>

<style scoped></style>
