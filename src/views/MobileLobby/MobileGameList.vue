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
    <div class="divider-wrapper mb-1 flex items-center">
      <div class="divider"></div>
      <div class="divder-text">傳統多球玩法</div>
      <div class="divider"></div>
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
.divider-wrapper {
  display: flex;
  align-items: center;
}

.divder-text {
  width: 90px;
  font-size: 15px;
  background-color: transparent;
  color: #fff;
  margin: 0 10px;
}

.divider {
  width: calc((100% - 110px) / 2);
  height: 4px;
  border-radius: 5px;
  background: var(
    --tit_line,
    linear-gradient(180deg, rgba(255, 220, 102, 0.6) 0%, rgba(255, 250, 234, 0) 100%)
  );
}
</style>
