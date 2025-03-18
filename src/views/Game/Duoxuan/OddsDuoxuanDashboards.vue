<script setup lang="ts">
import DuoxuanPickerDashboard from './DuoxuanPickerDashboard.vue'
import DuoxuanBetDashboard from './DuoxuanBetDashboard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 xl:justify-center">
    <DuoxuanPickerDashboard />

    <DuoxuanBetDashboard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px] xl:hidden"></div>
  </div>
</template>
