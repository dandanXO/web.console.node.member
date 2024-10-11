<script setup lang="ts">
import BetDashboard from '../BetDashboard.vue'
import NumberPickerDashboard from '../NumberPickerDashboard.vue'
import ShuangmianDashboard from '../ShuangmianDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 收單區 -->
    <BetDashboard />

    <!-- 選號模組 -->
    <NumberPickerDashboard />

    <ShuangmianDashboard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
  </div>
</template>
