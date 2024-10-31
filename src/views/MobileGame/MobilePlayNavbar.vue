<script setup lang="ts">
import { useAppStore, useGameStore } from '@/stores'

const appStore = useAppStore()
const gameStore = useGameStore()
</script>

<template>
  <div
    role="tablist"
    class="mobile-play-navbar tabs tabs-bordered w-full overflow-x-auto whitespace-nowrap text-white"
  >
    <!-- <button role="tab" class="tab">二三四星</button>
    <button role="tab" class="tab tab-active">全車</button>
    <button role="tab" class="tab">特碼</button>
    <button role="tab" class="tab">正碼</button> -->

    <button
      v-for="playType in appStore.playNavList"
      :key="playType.id"
      role="tab"
      class="tab w-[25vw]"
      :class="gameStore.currentPlayId === playType.id ? 'tab-active' : ''"
      @click="gameStore.currentPlayId = playType.id"
    >
      {{ playType.title }}
    </button>
  </div>
</template>

<style scoped lang="scss">
.mobile-play-navbar {
  & > button.tab {
    border-width: 0;
    background: linear-gradient(to bottom, #1010101a, #ffec875e) !important;
  }

  & > button.tab.tab-active {
    border-color: theme('colors.main-400');
    border-bottom-width: 3px;
    /* border-color 設定 transparent 會影響漸層背景, 因此改用 padding-top 來還原高度 */
    padding-top: 3px;
  }

  &::-webkit-scrollbar {
    display: none;
  }

  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
