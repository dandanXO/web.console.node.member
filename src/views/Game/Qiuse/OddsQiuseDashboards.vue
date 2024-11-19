<script setup lang="ts">
import QiusePickerDashboard from './QiusePickerDashboard.vue'
import QiuseCategoryBoard from './QiuseCategoryBoard.vue'
</script>
<template>
  <div class="flex flex-1 justify-start gap-2 2xl:justify-center">
    <!-- 選號模組 -->
    <QiusePickerDashboard />

    <!-- 下注模組 -->
    <QiuseCategoryBoard />

    <!-- Placeholder element, 用以補足 overflow: scroll padding-right 空間 -->
    <div class="after:content=[' '] divider h-full min-w-[15px]"></div>
  </div>
</template>
