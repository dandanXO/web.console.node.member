<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

import { useGameStore } from '@/stores'
import MobilePlayNavbar from '@/components/MobilePlayNavbar'

import MobileGameNavbar from './MobileGameNavbar.vue'
import MobileGameStatus from './MobileGameStatus.vue'
import MobileSpanResultsSwitcher from './MobileSpanResultsSwitcher.vue'
import MobileGameDashboard from './MobileGameDashboard.vue'
import MobilePlaysModal from './MobilePlaysModal.vue'
import MobileClosedGameMessage from './MobileClosedGameMessage.vue'

const showPlaysModal = ref(false)
const gameStore = useGameStore()
const { isSpanOpened, currentSpanInfo } = storeToRefs(gameStore)
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar />
    <MobileGameStatus />
    <MobileSpanResultsSwitcher />

    <div class="w-full flex-1 overflow-y-auto" id="mobileGameViewContainer">
      <template v-if="currentSpanInfo && !isSpanOpened">
        <MobileClosedGameMessage />
      </template>
      <template v-else>
        <MobilePlayNavbar @toggle-plays-modal="showPlaysModal = !showPlaysModal" />
        <MobileGameDashboard />
      </template>
    </div>
  </div>
  <MobilePlaysModal v-model:open="showPlaysModal" />
</template>
