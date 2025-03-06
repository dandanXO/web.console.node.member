<script setup lang="ts">
import MobileGameNavbar from '../MobileGame/MobileGameNavbar.vue'
import MobileGameMarquee from '../MobileGame/MobileGameMarquee.vue'
import MobileGameResults from './MobileGameResults.vue'
import MobileGameInfoBar from './MobileGameInfoBar.vue'
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar />
    <MobileGameInfoBar />
    <MobileGameResults />
  </div>
</template>
