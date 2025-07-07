<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import MobileTopNav from '@/components/MobileTopNav/MobileTopNav.vue'
import MobileGameNavbar from '../MobileGame/MobileGameNavbar.vue'
import MobileGameStatus from '../MobileGame/MobileGameStatus.vue'

import MobileGameResults from './MobileGameResults.vue'

const route = useRoute()
const isLobbyGameResults = computed(() => route.name === 'lobby-game-results')
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <template v-if="isLobbyGameResults">
      <MobileTopNav />
    </template>
    <template v-else>
      <MobileGameNavbar />
      <MobileGameStatus />
    </template>

    <MobileGameResults />
  </div>
</template>
