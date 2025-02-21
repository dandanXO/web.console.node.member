<script setup lang="ts">
import Tewei3NumberPickerDashboard from './Tewei3NumberPickerDashboard.vue'
import Tewei3ExpressBetBoard from './Tewei3ExpressBetBoard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 xl:justify-center">
    <!-- 選號模組 -->
    <Tewei3NumberPickerDashboard />
    <!-- 投注模組 -->
    <Tewei3ExpressBetBoard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px] xl:hidden"></div>
  </div>
</template>
