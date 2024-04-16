<script setup lang="ts">
import BetDashboard from '@/components/BetDashboard'
import BallPickerDashboard from '@/components/BallPickerDashboard'
</script>
<template>
  <!-- TODO: Add i18n config for all text -->
  <div class="w-full flex-1 p-[20px]">
    <div class="flex flex-1 gap-2">
      <!-- 收單區 -->
      <BetDashboard />

      <!-- 選球模組 -->
      <BallPickerDashboard />

      <!-- [SFC] 包牌區: Name TBD -->
      <div class="flex flex-col rounded-[20px] bg-white px-[15px] py-[10px] text-txt-base">
        <div>組數倍數</div>
        <div>配比包牌</div>
      </div>
    </div>
  </div>
</template>
