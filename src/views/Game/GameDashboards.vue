<script setup lang="ts">
import { useAuthStore } from '@/stores'
import { UserCategory } from '@/types'
import BetDashboard from './BetDashboard.vue'
import NumberPickerDashboard from './NumberPickerDashboard.vue'
import BetComboDashboard from './BetComboDashboard.vue'

const authStore = useAuthStore()
</script>
<template>
  <div class="w-full flex-1 overflow-auto p-[20px]">
    <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
      <!-- 現金版 -->
      <template v-if="authStore.userInfo?.category === UserCategory.cash">
        <!-- TODO: Render different dashboard based on play type (diff play & diff userInfo UserCategory) -->
        <!-- 收單區 -->
        <BetDashboard />

        <!-- 選號模組 -->
        <NumberPickerDashboard />

        <!-- 包牌區 -->
        <BetComboDashboard />
      </template>

      <!-- 信用版 -->
      <template v-else>
        <!-- TODO: Render different dashboard based on play type (diff play & diff userInfo UserCategory) -->
        <!-- 收單區 -->
        <BetDashboard />

        <!-- 選號模組 -->
        <NumberPickerDashboard />

        <!-- 包牌區 -->
        <BetComboDashboard />
      </template>

      <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
      <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
    </div>
  </div>
</template>
