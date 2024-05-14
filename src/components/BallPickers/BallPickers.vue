<script setup lang="ts">
import BallPicker from './BallPicker.vue'
import { DEFAULT_BALLS_COUNT } from '@/utils/constants'

/**
 * TODO: BallPicker 的 v-for 來源是一個完整的 array, array item 中有單個 BallPicker
 * 所需的所有資料 (array from game store)
 */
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
