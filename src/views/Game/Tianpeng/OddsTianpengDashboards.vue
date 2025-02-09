<script setup lang="ts">
import TianpengNumberPickerDashboard from './TianpengNumberPickerDashboard.vue'
import TianpengBetDashboard from './TianpengBetDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <TianpengNumberPickerDashboard />

    <!-- 送單模組 -->
    <TianpengBetDashboard />
  </div>
</template>
