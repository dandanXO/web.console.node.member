<script setup lang="ts">
import ScrollArea from '@/components/ScrollArea'
import XingpengNumberPickerDashboard from './XingpengNumberPickerDashboard.vue'
import XingpengBetDashboard from './XingpengBetDashboard.vue'
</script>
<template>
  <ScrollArea class="w-full">
    <div class="flex w-full min-w-[1140px] flex-1 justify-start gap-2 2xl:justify-center">
      <!-- 選號模組 -->
      <XingpengNumberPickerDashboard />

      <!-- 送單模組 -->
      <XingpengBetDashboard />
    </div>
  </ScrollArea>
</template>
