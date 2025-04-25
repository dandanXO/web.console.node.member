<script setup lang="ts">
import { ref } from 'vue'

import MobileGameNavbar from './MobileGameNavbar.vue'
import MobileGameMarquee from './MobileGameMarquee.vue'
import MobileSpanResultsSwitcher from './MobileSpanResultsSwitcher.vue'
import MobilePlayNavbar from './MobilePlayNavbar.vue'
import MobileGameDashboard from './MobileGameDashboard.vue'
import MobilePlaysModal from './MobilePlaysModal.vue'

const showPlaysModal = ref(false)
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar />
    <MobileGameMarquee />
    <MobileSpanResultsSwitcher />

    <div class="w-full flex-1 overflow-y-auto">
      <MobilePlayNavbar @toggle-plays-modal="showPlaysModal = !showPlaysModal" />
      <MobileGameDashboard />
    </div>
  </div>
  <MobilePlaysModal v-model:open="showPlaysModal" />
</template>
