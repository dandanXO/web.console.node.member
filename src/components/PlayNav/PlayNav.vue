<script setup lang="ts">
import { storeToRefs } from 'pinia'

import { useAppStore, usePlayStore, useGameStore } from '@/stores'
import SpanResultSwitcher from '@/components/SpanResultSwitcher'
import { onBeforeMount } from 'vue'

const appStore = useAppStore()
const playStore = usePlayStore()
const gameStore = useGameStore()
const { isSpanOpened } = storeToRefs(gameStore)

const getPlayButtonClass = (id: string, currentId: string) => {
  if (id === currentId) {
    return 'border-main-400'
  } else {
    return 'border-transparent hover:bg-[#5E5E5E] hover:text-white'
  }
}

onBeforeMount(() => {
  const matchedNavId = appStore.getMatchedNavId(playStore.currentMainPlayId)
  matchedNavId && appStore.setCurrentGameTab(matchedNavId)
})
</script>

<template>
  <div class="w-full p-[20px]">
    <div class="flex items-center justify-between gap-3 self-stretch">
      <!-- Game Tabs -->
      <div v-if="isSpanOpened" class="min-w-[850px] flex-1">
        <div class="game-tabs-gradient mx-auto flex w-fit text-[15px] font-normal text-white">
          <button
            v-for="tab in appStore.playNavTabs"
            :key="tab.id"
            :class="[
              'border-b-4 px-6 pb-3 pt-2',
              getPlayButtonClass(appStore.currentGameTab, tab.id),
            ]"
            @click="appStore.setCurrentGameTab(tab.id)"
          >
            {{ tab.title }}
          </button>
        </div>
        <div class="flex items-center justify-center gap-[15px] rounded-[100px] bg-bw-800 p-[8px]">
          <div
            v-for="playType in appStore.playNavList"
            :key="playType.id"
            :class="[
              'cursor-pointer rounded-[20px] border px-[12px] py-[4px] text-txt-base-dark',
              getPlayButtonClass(playStore.currentMainPlayId, playType.id),
            ]"
            @click="playStore.updateMainPlayId(playType.id)"
          >
            {{ playType.title }}
          </div>
        </div>
      </div>

      <!-- Game Result -->
      <SpanResultSwitcher />
    </div>
  </div>
</template>

<style scoped>
.game-tabs-gradient {
  background: linear-gradient(180deg, rgba(255, 220, 102, 0) 45%, rgba(255, 220, 102, 0.3) 100%);
}
</style>
