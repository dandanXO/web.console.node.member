<script setup lang="ts">
import { onMounted } from 'vue'

import GameCard from './GameCard.vue'
import { useGameStore } from '@/stores'

const gameStore = useGameStore()

onMounted(() => {
  gameStore.getGamesFromWs()
})
</script>

<template>
  <div class="w-full bg-transparent px-[5px] pt-[10px]">
    <div class="mb-1 flex items-center">
      <div class="divider-bg h-[4px] w-[calc((100%_-_110px)_/_2)] rounded-[5px]"></div>
      <div class="mx-[10px] w-[90px] bg-transparent text-[15px] text-white">
        {{ $t('lobbyNav.traditionalMultiBallGames') }}
      </div>
      <div class="divider-bg h-[4px] w-[calc((100%_-_110px)_/_2)] rounded-[5px]"></div>
    </div>

    <div class="grid grid-cols-2 gap-4">
      <GameCard
        v-for="gameInfo in gameStore.gameInfoList"
        :key="gameInfo.id"
        :game-info="gameInfo"
        class="card bg-base-100 shadow-xl"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.divider-bg {
  background: var(
    --tit_line,
    linear-gradient(180deg, rgba(255, 220, 102, 0.6) 0%, rgba(255, 250, 234, 0) 100%)
  );
}
</style>
