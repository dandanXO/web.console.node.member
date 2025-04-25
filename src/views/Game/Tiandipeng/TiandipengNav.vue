<script setup lang="ts">
import { useTiandipengPlayStore } from '@/stores'
import type { TiandipengSubPlayType } from '@/types'

const selfPlayStore = useTiandipengPlayStore()

const TIANDIPENG_SUB_PLAYS: TiandipengSubPlayType[] = ['TIANLIANPENG', 'TIANZHUPENG']
</script>

<template>
  <div role="tablist" class="tabs gap-[10px]">
    <button
      role="tab"
      class="tab h-6 px-2 text-[13px] font-bold text-white"
      :class="{
        'border-b-2 border-main-400': selfPlayStore.currentTiandipengNavId === subPlay,
      }"
      @click="selfPlayStore.currentTiandipengNavId = subPlay"
      v-for="subPlay in TIANDIPENG_SUB_PLAYS"
      :key="subPlay"
    >
      {{ $t(`tiandipengSubPlay.${subPlay}`) }}
    </button>
  </div>
</template>
