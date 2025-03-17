<script setup lang="ts">
import { useGameStore } from '@/stores'
import type { XingpengSubPlayType } from '@/types'

const gameStore = useGameStore()

const XINGPENG_SUB_PLAYS: XingpengSubPlayType[] = [
  'LIANPENG',
  'ZHUPENG',
  'SHUANGXINGLIANZHUPENG',
  'SHUANGLIANPENG',
  // NOTE: Hide below 2 plays for demo purpose
  // 'THREE_ZHONG_TWO',
  // 'TWO_ZHONG_TE',
]
</script>

<template>
  <div role="tablist" class="tabs gap-[10px]">
    <button
      role="tab"
      class="tab h-6 px-2 text-[13px] font-bold text-white"
      :class="{
        'border-b-2 border-main-400': gameStore.currentXingpengNavId === subPlay,
      }"
      @click="gameStore.currentXingpengNavId = subPlay"
      v-for="subPlay in XINGPENG_SUB_PLAYS"
      :key="subPlay"
    >
      {{ $t(`xingpengSubPlay.${subPlay}`) }}
    </button>
  </div>
</template>
