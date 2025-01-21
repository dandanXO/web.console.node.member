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
const isReachTop = ref(false)

const updateGameData = () => {
  if (gameStore.currentGameId) {
    gameStore.subscribeGamesFromWs([{ id: gameStore.currentGameId }])
  } else {
    // TODO: Redirect to lobby or show error when there's no gameId in url params
  }
}

const handleScroll = (event: Event) => {
  const target = event.target as HTMLElement
  console.log('target', target.scrollTop)
  isReachTop.value = target.scrollTop >= 75
}

watch(isReachTop, (newisReachTop) => {
  console.log('newisReachTop', newisReachTop)
})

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

    <div class="w-full flex-1 overflow-y-auto pb-[60px]" @scroll="handleScroll">
      <MobileGameOrderNavbar v-model="currentOrderType" />
      <MobileGameOrdersTab v-model:currentTab="currentTab" />
      <MobileInstantOrders
        v-if="currentOrderType === 0"
        :span-status="currentTab"
        :is-reach-top="isReachTop"
      />
      <MobileCategorizedOrders v-else :span-status="currentTab" />
    </div>
  </div>
</template>
