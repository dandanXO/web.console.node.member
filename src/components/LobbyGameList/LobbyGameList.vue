<script setup lang="ts">
import { onMounted } from 'vue'

import GameCard from './GameCard.vue'
import { useSocketStore, useGameStore } from '@/stores'

const socketStore = useSocketStore()
const gameStore = useGameStore()

onMounted(() => {
  socketStore.emit({
    action: 'REQ.GET.games',
    data: {
      query: {
        fields: 'span', // 需要 span 資訊以展示遊戲細節數據 (e.g., 開關盤狀態 & 時間...etc.)
      },
    },
  })
})
</script>

<template>
  <div
    class="mb-5 grid w-full grid-cols-[repeat(auto-fit,minmax(354px,max-content))] justify-center gap-[30px] px-5"
  >
    <GameCard v-for="gameInfo in gameStore.gameInfoList" :key="gameInfo.id" :game-info="gameInfo" />
  </div>
</template>

<style scoped></style>
