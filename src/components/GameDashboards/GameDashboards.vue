<script setup lang="ts">
import BetDashboard from '@/components/BetDashboard'
import NumberPickerDashboard from '@/components/NumberPickerDashboard'
import BetComboDashboard from '@/components/BetComboDashboard'
</script>
<template>
  <div class="w-full flex-1 overflow-auto p-[20px]">
    <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
      <!-- 收單區 -->
      <BetDashboard />

      <!-- 選號模組 -->
      <NumberPickerDashboard />

      <!-- 包牌區 -->
      <BetComboDashboard />

      <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
      <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
    </div>
  </div>
</template>
