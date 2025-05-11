<script setup lang="ts">
import NumberPickerDashboard from '../QuancheTemaZhengmaCommon/NumberPickerDashboard.vue'
import ShuangmianDashboard from '../QuancheTemaZhengmaCommon/ShuangmianDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <NumberPickerDashboard />

    <!-- 包牌區 -->
    <ShuangmianDashboard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
  </div>
</template>
