<script setup lang="ts">
import BallPicker from './BallPicker.vue'
import { DEFAULT_BALLS_COUNT } from '@/utils/constants'
</script>
<template>
  <div class="grid grid-flow-col grid-rows-10 gap-[2px] bg-[#ECECEC]">
    <div
      v-for="index in DEFAULT_BALLS_COUNT"
      :key="index"
      class="flex items-center justify-center text-white"
    >
      <BallPicker :ball-index="index" />
    </div>
  </div>
</template>
