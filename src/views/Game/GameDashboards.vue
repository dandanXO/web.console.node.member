<script setup lang="ts">
import { useGameStore } from '@/stores'
import CashQuancheDashboards from './CashQuancheDashboards.vue'
import CashTemaDashboards from './CashTemaDashboards.vue'
import CashZhengmaDashboards from './CashZhengmaDashboards.vue'
import CreditQuancheDashboards from './CreditQuancheDashboards.vue'

const gameStore = useGameStore()
</script>
<template>
  <div class="w-full flex-1 overflow-auto p-[20px]">
    <!-- 現金版 -->
    <template v-if="gameStore.isCashGame">
      <CashQuancheDashboards v-show="gameStore.currentPlayId === 'QUANCHE'" />
      <CashTemaDashboards v-show="gameStore.currentPlayId === 'TEMA'" />
      <CashZhengmaDashboards v-show="gameStore.currentPlayId === 'ZHENGMA'" />
    </template>

    <!-- 信用版 -->
    <template v-else>
      <CreditQuancheDashboards v-show="gameStore.currentPlayId === 'QUANCHE'" />
    </template>
  </div>
</template>
