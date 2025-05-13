<script setup lang="ts">
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'

import GameNav from '@/components/GameNav'
import ScrollArea from '@/components/ScrollArea'
import { useGameStore, usePlayStore } from '@/stores'
import PlayNav from '@/components/PlayNav'
import GameDashboards from './GameDashboards.vue'

const gameStore = useGameStore()
const playStore = usePlayStore()

const { isSpanOpened, currentSpanInfo } = storeToRefs(gameStore)

onMounted(() => {
  gameStore.getGameFromWs(gameStore.currentGameId)
  playStore.getGameStepOfPlay({
    gameId: gameStore.currentGameId,
    playId: playStore.currentDetailPlayId,
  })
})
</script>
<template>
  <div class="flex-1 bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center">
    <GameNav />

    <ScrollArea class="w-full">
      <!-- 有當前期別資料currentSpanInfo 才做顯示，避免閃出關盤畫面 -->
      <template v-if="isSpanOpened && currentSpanInfo">
        <PlayNav />
        <GameDashboards />
      </template>
      <template v-else-if="!isSpanOpened && currentSpanInfo">
        <!-- 關盤畫面 -->
        <div class="flex-1 px-[20px] pb-[20px]">
          <div
            class="flex min-h-[658px] w-full items-center justify-center rounded-[10px] bg-white px-[20px] py-[20px]"
          >
            <div>
              <img src="@/assets/images/game-closeGame.svg" />
              <p class="mt-[20px] text-center text-[18px] font-bold">
                {{ $t('gameStatus.thisGame')
                }}<span class="text-[#166EC0]">{{ $t('gameStatus.closed') }}</span>
              </p>
            </div>
          </div>
        </div>
      </template>
    </ScrollArea>
  </div>
</template>
