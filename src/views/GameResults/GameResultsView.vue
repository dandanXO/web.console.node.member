<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { BaseLayout } from '@/layouts'
import LobbyNav from '@/components/LobbyNav'
import GameNav from '@/components/GameNav'
import GameResultDashboard from './GameResultDashboard.vue'

const route = useRoute()

const isLobbyGameResults = computed(() => route.name === 'lobby-game-results')
</script>
<template>
  <BaseLayout :is-dark="!isLobbyGameResults">
    <LobbyNav v-if="isLobbyGameResults" />
    <GameNav v-else />
    <GameResultDashboard />
  </BaseLayout>
</template>
