<script setup lang="ts">
import { ref } from 'vue'
import { storeToRefs } from 'pinia'

import MobileGameNavbar from './MobileGameNavbar.vue'
import MobileGameMarquee from './MobileGameMarquee.vue'
import MobileSpanResultsSwitcher from './MobileSpanResultsSwitcher.vue'
import MobilePlayNavbar from './MobilePlayNavbar.vue'
import MobileGameDashboard from './MobileGameDashboard.vue'
import MobilePlaysModal from './MobilePlaysModal.vue'

import { useGameStore } from '@/stores'
const showPlaysModal = ref(false)
const gameStore = useGameStore()
const { isSpanOpened, currentSpanInfo } = storeToRefs(gameStore)
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar />
    <MobileGameMarquee />
    <MobileSpanResultsSwitcher />

    <div class="w-full flex-1 overflow-y-auto">
      <template v-if="currentSpanInfo && !isSpanOpened">
        <div class="flex h-full items-center justify-center">
          <div>
            <img src="@/assets/images/game-closeGame.svg" />
            <p class="mt-[20px] text-center text-[18px] font-bold text-white">
              {{ $t('gameStatus.thisGame')
              }}<span class="text-[#166EC0]">{{ $t('gameStatus.closed') }}</span>
            </p>
          </div>
        </div>
      </template>
      <template v-else>
        <MobilePlayNavbar @toggle-plays-modal="showPlaysModal = !showPlaysModal" />
        <MobileGameDashboard />
      </template>
    </div>
  </div>
  <MobilePlaysModal v-model:open="showPlaysModal" />
</template>
