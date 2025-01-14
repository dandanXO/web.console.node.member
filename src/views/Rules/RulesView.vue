<script setup lang="ts">
import GameNav from '@/components/GameNav'

import RulesNav from './RulesNav.vue'
import RulesContent from './RulesContent.vue'
</script>

<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <GameNav />
    <div class="w-full p-5">
      <RulesNav />
      <RulesContent />
    </div>
  </div>
</template>
