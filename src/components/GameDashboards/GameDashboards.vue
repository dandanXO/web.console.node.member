<script setup lang="ts">
import BetDashboard from '@/components/BetDashboard'
import BallPickerDashboard from '@/components/BallPickerDashboard'
import BetComboDashboard from '@/components/BetComboDashboard'
</script>
<template>
  <div class="w-full flex-1 overflow-x-scroll p-[20px]">
    <div class="flex flex-1 gap-2">
      <!-- 收單區 -->
      <BetDashboard />

      <!-- 選球模組 -->
      <BallPickerDashboard />

      <!-- 包牌區 -->
      <BetComboDashboard />
    </div>
  </div>
</template>
