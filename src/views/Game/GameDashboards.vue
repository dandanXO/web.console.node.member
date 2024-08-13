<script setup lang="ts">
import { useAuthStore, useGameStore } from '@/stores'
import { UserCategory } from '@/types'
import CashQuancheDashboards from './CashQuancheDashboards.vue'
import CashTemaDashboards from './CashTemaDashboards.vue'
import CashZhengmaDashboards from './CashZhengmaDashboards.vue'
import CreditQuancheDashboards from './CreditQuancheDashboards.vue'

const authStore = useAuthStore()
const gameStore = useGameStore()
</script>
<template>
  <div class="w-full flex-1 overflow-auto p-[20px]">
    <!-- 現金版 -->
    <template v-if="authStore.userInfo?.category === UserCategory.cash">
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
