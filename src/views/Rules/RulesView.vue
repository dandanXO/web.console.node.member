<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import GameNav from '@/components/GameNav'
import LobbyNav from '@/components/LobbyNav'
import { useGameStore } from '@/stores'
import type { GameTypeId } from '@/types'

import RulesNav from './RulesNav.vue'
import RulesContent from './RulesContent.vue'

const route = useRoute()
const currentRouteName = route.name

const gameStore = useGameStore()
// 透過遊戲進入, 會判定當前遊戲是哪個, 切換到對應 tab 的規則，而從 Lobby 進入則是預設是六合規則 tab
const defaultTab = computed<GameTypeId>(() =>
  currentRouteName === 'lobby-rules' ? 'LOTTOSIX' : gameStore.currentGameId,
)
</script>

<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <LobbyNav v-if="currentRouteName === 'lobby-rules'" />
    <GameNav v-else />

    <div class="w-full p-5">
      <RulesNav :default-tab="defaultTab" />
      <RulesContent />
    </div>
  </div>
</template>
