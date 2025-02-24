<script setup lang="ts">
import { computed } from 'vue'
import MobileTewei3NumberPicker from './MobileTewei3NumberPicker.vue'

const props = defineProps<{
  selectedTewei3Line: number
}>()

const tewei3Numbers = computed(() => {
  return Array.from({ length: 100 }, (_, index) => props.selectedTewei3Line + index)
})
</script>

<template>
  <div class="grid grid-cols-5 gap-[10px] p-2.5">
    <div
      v-for="num in tewei3Numbers"
      :key="num"
      class="flex items-center justify-center text-white"
    >
      <MobileTewei3NumberPicker :number="num" />
    </div>
  </div>
</template>
