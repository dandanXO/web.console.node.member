<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import BaseLayout from '@/components/BaseLayout'
import GameNav from '@/components/GameNav'
import LobbyNav from '@/components/LobbyNav'
import { useGameStore } from '@/stores'
import type { GameTypeId } from '@/types'

import RulesNav from './RulesNav.vue'
import RulesContent from './RulesContent.vue'

const route = useRoute()
const isLobbyRules = computed(() => route.name === 'lobby-rules')

const gameStore = useGameStore()
// 透過遊戲進入, 會判定當前遊戲是哪個, 切換到對應 tab 的規則，而從 Lobby 進入則是預設是六合規則 tab

const defaultTab = computed<GameTypeId>(() =>
  isLobbyRules.value ? 'LOTTOSIX' : gameStore.currentGameId,
)
</script>

<template>
  <BaseLayout :is-dark="!isLobbyRules">
    <LobbyNav v-if="isLobbyRules" />
    <GameNav v-else />

    <div class="w-full p-5">
      <RulesNav :default-tab="defaultTab" />
      <RulesContent />
    </div>
  </BaseLayout>
</template>
