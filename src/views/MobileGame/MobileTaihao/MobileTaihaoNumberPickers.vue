<script setup lang="ts">
import MobileTaihaoNumberPicker from './MobileTaihaoNumberPicker.vue'

const TAIHAO_NUMBERS = Array.from({ length: 100 }, (_, index) => index)
</script>
<template>
  <div class="grid grid-cols-5 gap-[10px] p-2.5">
    <div
      v-for="num in TAIHAO_NUMBERS"
      :key="num"
      class="flex items-center justify-center text-white"
    >
      <MobileTaihaoNumberPicker :number="num" />
    </div>
  </div>
</template>
