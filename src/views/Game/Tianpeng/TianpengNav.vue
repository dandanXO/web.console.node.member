<script setup lang="ts">
import { useGameStore } from '@/stores'
import type { TianpengSubPlayType } from '@/types'

const gameStore = useGameStore()

const TIANDIPENG_SUB_PLAYS: TianpengSubPlayType[] = ['TIANLIANPENG', 'TIANZHUPENG']
</script>

<template>
  <div role="tablist" class="tabs gap-[10px]">
    <button
      role="tab"
      class="tab h-6 px-2 text-[13px] font-bold text-white"
      :class="{
        'border-b-2 border-main-400': gameStore.currentTianpengNavId === subPlay,
      }"
      @click="gameStore.currentTianpengNavId = subPlay"
      v-for="subPlay in TIANDIPENG_SUB_PLAYS"
      :key="subPlay"
    >
      {{ $t(`tianpengSubPlay.${subPlay}`) }}
    </button>
  </div>
</template>
