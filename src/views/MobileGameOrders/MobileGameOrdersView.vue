<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'

import { useGameStore } from '@/stores'
import { SpanStatus } from '@/types'
import MobileGameNavbar from '../MobileGame/MobileGameNavbar.vue'
import MobileGameMarquee from '../MobileGame/MobileGameMarquee.vue'
import MobileGameOrderNavbar from './MobileGameOrderNavbar.vue'
import MobileInstantOrders from './MobileInstantOrders.vue'
import MobileCategorizedOrders from './MobileCategorizedOrders.vue'
import MobileGameOrdersTab from './MobileGameOrdersTab.vue'

const gameStore = useGameStore()

const currentOrderType = ref(0)
const currentTab = ref<SpanStatus | 'ALL'>('ALL')
const currentPage = ref(1) // 之後要串接WS
const pageSize = ref(20) // 之後要串接WS
const total = ref(50) // 之後要串接WS

const updateGameData = () => {
  if (gameStore.currentGameId) {
    gameStore.subscribeGamesFromWs([{ id: gameStore.currentGameId }])
  } else {
    // TODO: Redirect to lobby or show error when there's no gameId in url params
  }
}

watch(
  [currentPage, currentTab, pageSize],
  ([newCurrentPage, newActiveStatusTab, newPageSize]) => {
    if (!gameStore.currentSpanInfo?.id || !gameStore.currentGameId) return

    gameStore.getOrdersFromWs({
      page: newCurrentPage,
      size: newPageSize,
      gameId: gameStore.currentGameId,
      spanId: gameStore.currentSpanInfo.id,
      ...(newActiveStatusTab !== 'ALL' && { status: newActiveStatusTab }),
    })
  },
  {
    immediate: true,
  },
)

onMounted(() => {
  updateGameData()
})
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar />
    <MobileGameMarquee />

    <div class="w-full flex-1 overflow-y-auto pb-16">
      <MobileGameOrderNavbar v-model="currentOrderType" />
      <MobileGameOrdersTab v-model:currentTab="currentTab" />
      <MobileInstantOrders v-if="currentOrderType === 0" :span-status="currentTab" />
      <MobileCategorizedOrders v-else :span-status="currentTab" />
    </div>
  </div>
</template>
