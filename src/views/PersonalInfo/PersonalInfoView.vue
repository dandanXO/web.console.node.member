<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { BaseLayout } from '@/layouts'
import GameNav from '@/components/GameNav'
import LobbyNav from '@/components/LobbyNav'
import ScrollArea from '@/components/ScrollArea'
import PersonalInfoDashboard from './PersonalInfoDashboard.vue'

const route = useRoute()
const isLobbyPersonalInfo = computed(() => route.name === 'lobby-personal-info')
</script>
<template>
  <BaseLayout :is-dark="!isLobbyPersonalInfo">
    <LobbyNav v-if="isLobbyPersonalInfo" />
    <GameNav v-else />
    <ScrollArea class="w-full">
      <PersonalInfoDashboard />
    </ScrollArea>
  </BaseLayout>
</template>
