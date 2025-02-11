<script setup lang="ts">
import MobileTaihaoNumberPicker from './MobileTaihaoNumberPicker.vue'

const TAIHAO_NUMBERS = Array.from({ length: 100 }, (_, index) => index)

const selectedLines = defineModel<number[]>('selectedLines', { required: true })
const selectedTens = defineModel<number[]>('selectedTens', { required: true })
const selectedOnes = defineModel<number[]>('selectedOnes', { required: true })
</script>
<template>
  <div class="grid grid-cols-5 gap-[10px] p-2.5">
    <div
      v-for="num in TAIHAO_NUMBERS"
      :key="num"
      class="flex items-center justify-center text-white"
    >
      <MobileTaihaoNumberPicker
        :number="num"
        v-model:selected-lines="selectedLines"
        v-model:selected-tens="selectedTens"
        v-model:selected-ones="selectedOnes"
      />
    </div>
  </div>
</template>
