<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

import { OrderStatus } from '@/types'
import MobileGameNavbar from '../MobileGame/MobileGameNavbar.vue'
import MobileGameStatus from '../MobileGame/MobileGameStatus.vue'
import MobileGameOrderNavbar from './MobileGameOrderNavbar.vue'
import MobileInstantOrders from './MobileInstantOrders.vue'
import MobileCategorizedOrders from './MobileCategorizedOrders.vue'
import MobileGameOrdersTab from './MobileGameOrdersTab.vue'

const currentOrderType = ref(0)
const currentTab = ref<OrderStatus | 'ALL'>('ALL')
const route = useRoute()
const isLobby = computed(() => route.name === 'lobby-orders')
</script>
<template>
  <div
    class="flex h-screen flex-1 flex-col items-center bg-[url('@/assets/images/game-bg.jpeg')] bg-cover bg-center"
  >
    <MobileGameNavbar :isLobby="isLobby" />
    <MobileGameStatus />

    <div class="w-full flex-1 overflow-y-auto pb-[60px]">
      <MobileGameOrderNavbar v-model="currentOrderType" />
      <MobileGameOrdersTab v-model:currentTab="currentTab" />
      <MobileInstantOrders v-if="currentOrderType === 0" :order-status="currentTab" />
      <MobileCategorizedOrders v-else :span-status="currentTab" />
    </div>
  </div>
</template>
