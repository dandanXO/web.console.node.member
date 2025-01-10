<script setup lang="ts">
import GameNav from '@/components/GameNav'

import RuleNav from './RuleNav.vue'
import RuleContent from './RuleContent.vue'
</script>

<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <GameNav />
    <div class="w-full p-5">
      <RuleNav />
      <RuleContent />
    </div>
  </div>
</template>
