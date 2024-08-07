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
    <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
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

      <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
      <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
    </div>
  </div>
</template>
