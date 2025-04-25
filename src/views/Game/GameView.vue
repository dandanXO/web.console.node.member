<script setup lang="ts">
import GameNav from '@/components/GameNav'
import ScrollArea from '@/components/ScrollArea'
import PlayNav from './PlayNav.vue'
import GameDashboards from './GameDashboards.vue'
</script>
<template>
  <div class="flex-1 bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center">
    <GameNav />

    <ScrollArea class="w-full">
      <PlayNav />
      <GameDashboards />
    </ScrollArea>
  </div>
</template>
