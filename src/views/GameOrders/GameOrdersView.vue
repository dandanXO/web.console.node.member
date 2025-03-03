<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import GameNav from '@/components/GameNav'
import LobbyNav from '@/components/LobbyNav/LobbyNavDark.vue'
import ScrollArea from '@/components/ScrollArea'
import GameOrders from './GameOrders.vue'

const route = useRoute()
const isLobbyOrders = computed(() => route.name === 'lobby-orders')
</script>
<template>
  <div
    class="flex flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <LobbyNav v-if="isLobbyOrders" />
    <GameNav v-else />
    <ScrollArea class="w-full">
      <div
        class="flex w-full min-w-[1200px] flex-1 items-center justify-center px-[20px] pb-[20px]"
      >
        <GameOrders />
      </div>
    </ScrollArea>
  </div>
</template>
