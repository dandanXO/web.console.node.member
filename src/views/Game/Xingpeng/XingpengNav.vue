<template>
  <div role="tablist" class="tabs gap-[10px]">
    <button
      role="tab"
      class="tab h-6 px-2 text-[13px] font-bold text-white"
      :class="{
        'border-b-2 border-main-400': gameStore.currentXingpengBetId === item.id,
      }"
      @click="gameStore.currentXingpengBetId = item.id"
      v-for="item in XINGPENG_BET_LIST"
      :key="item.id"
    >
      {{ item.title }}
    </button>
  </div>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores'
import type { XingpengBetType } from '@/types'

const gameStore = useGameStore()

const XINGPENG_BET_LIST: { id: XingpengBetType; title: string }[] = [
  { title: '連碰', id: 'LIANPENG' },
  { title: '柱碰', id: 'ZHUPENG' },
  { title: '連柱碰', id: 'LIANZHUPENG' },
]
</script>
