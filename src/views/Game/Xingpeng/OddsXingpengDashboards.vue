<script setup lang="ts">
import XingpengNumberPickerDashboard from './XingpengNumberPickerDashboard.vue'
import XingpengBetDashboard from './XingpengBetDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <XingpengNumberPickerDashboard class="flex-1" />

    <!-- 送單模組 -->
    <XingpengBetDashboard class="w-[250px]" />
  </div>
</template>
