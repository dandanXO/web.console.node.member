<script setup lang="ts">
import MobileGameNavbar from '../MobileGame/MobileGameNavbar.vue'
import MobileGameStatus from '../MobileGame/MobileGameStatus.vue'

import MobileGameResults from './MobileGameResults.vue'
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar />
    <MobileGameStatus />
    <MobileGameResults />
  </div>
</template>
