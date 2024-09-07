<script setup lang="ts">
import BallColorPickerDashboard from './BallColor/BallColorPickerDashboard.vue'
import BallColorBetDashboard from './BallColor/BallColorBetDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <BallColorPickerDashboard />

    <!-- 下注模組 -->
    <BallColorBetDashboard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
  </div>
</template>
