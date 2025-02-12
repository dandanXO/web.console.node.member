<script setup lang="ts">
import TiandipengNumberPickerDashboard from './TiandipengNumberPickerDashboard.vue'
import TiandipengBetDashboard from './TiandipengBetDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <TiandipengNumberPickerDashboard />

    <!-- 送單模組 -->
    <TiandipengBetDashboard />
  </div>
</template>
