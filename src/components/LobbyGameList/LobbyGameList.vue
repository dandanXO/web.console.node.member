<script setup lang="ts">
import { watch } from 'vue'

import GameCard from './GameCard.vue'
import { useSocketStore, useGameStore } from '@/stores'

const socketStore = useSocketStore()
const gameStore = useGameStore()

watch(
  () => socketStore.isConnected,
  (newIsConnected) => {
    if (newIsConnected) {
      socketStore.emit({
        action: 'REQ.GET.games',
      })
    }
  },
)
</script>

<template>
  <div
    class="mb-5 grid w-full grid-cols-[repeat(auto-fit,minmax(354px,max-content))] justify-center gap-[30px] px-5"
  >
    <GameCard v-for="gameInfo in gameStore.gameInfoList" :key="gameInfo.id" :game-info="gameInfo" />
  </div>
</template>

<style scoped></style>
