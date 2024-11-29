<script setup lang="ts">
import TaihaoNumberPickerDashboard from './TaihaoNumberPickerDashboard.vue'
import ShuangmianDashboard from '../ShuangmianDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 xl:justify-center">
    <!-- 選號模組 -->
    <TaihaoNumberPickerDashboard />

    <ShuangmianDashboard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px] xl:hidden"></div>
  </div>
</template>
