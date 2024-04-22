<script setup lang="ts">
import BetDashboard from '@/components/BetDashboard'
import BallPickerDashboard from '@/components/BallPickerDashboard'
import BetComboDashboard from '@/components/BetComboDashboard'
</script>
<template>
  <div class="w-full flex-1 overflow-x-scroll p-[20px]">
    <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
      <!-- 收單區 -->
      <BetDashboard />

      <!-- 選球模組 -->
      <BallPickerDashboard />

      <!-- 包牌區 -->
      <BetComboDashboard />

      <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
      <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
    </div>
  </div>
</template>
