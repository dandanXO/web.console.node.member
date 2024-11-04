<script setup lang="ts">
import { useAppStore, useGameStore } from '@/stores'

const appStore = useAppStore()
const gameStore = useGameStore()

const getTabClass = (playTypeId: string) => {
  return gameStore.currentPlayId === playTypeId
    ? 'border-b-[3px] border-main-400 pt-[3px]'
    : 'border-0'
}
</script>

<template>
  <div
    role="tablist"
    class="mobile-play-navbar tabs w-full overflow-x-auto whitespace-nowrap text-white"
  >
    <button
      v-for="playType in appStore.playNavList"
      :key="playType.id"
      role="tab"
      class="tab w-[25vw] bg-gradient-to-b from-[#1010101a] to-[#ffec875e]"
      :class="getTabClass(playType.id)"
      @click="gameStore.currentPlayId = playType.id"
    >
      {{ playType.title }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.mobile-play-navbar {
  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
