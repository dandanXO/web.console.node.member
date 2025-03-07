<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { BaseLayout } from '@/layouts'
import GameNav from '@/components/GameNav'
import LobbyNav from '@/components/LobbyNav'
import ScrollArea from '@/components/ScrollArea'
import GameOrders from './GameOrders.vue'

const route = useRoute()
const isLobbyOrders = computed(() => route.name === 'lobby-orders')
</script>
<template>
  <BaseLayout :is-dark="!isLobbyOrders">
    <LobbyNav v-if="isLobbyOrders" />
    <GameNav v-if="!isLobbyOrders" />
    <ScrollArea class="w-full">
      <div
        class="flex w-full min-w-[1200px] flex-1 items-center justify-center px-[20px] pb-[20px]"
      >
        <GameOrders />
      </div>
    </ScrollArea>
  </BaseLayout>
</template>
