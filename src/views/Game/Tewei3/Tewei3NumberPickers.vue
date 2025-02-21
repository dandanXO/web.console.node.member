<script setup lang="ts">
import { computed, type StyleValue } from 'vue'

import Tewei3NumberPicker from './Tewei3NumberPicker.vue'

defineProps<{
  tabIndex: number
}>()

const gridCellsStyle = computed<StyleValue>(() => {
  const rowsCount = 10
  return {
    gridTemplateRows: `repeat(${rowsCount},minmax(0,1fr))`,
  }
})
</script>
<template>
  <div class="flex flex-col">
    <!-- grid cells -->
    <div
      class="grid grid-flow-col border-l-[1px] border-t-[1px] border-[#ECECEC] bg-white"
      :style="gridCellsStyle"
    >
      <div v-for="index in 100" :key="index" class="flex items-center justify-center text-white">
        <Tewei3NumberPicker :number="index - 1" :tabIndex="tabIndex" />
      </div>
    </div>
  </div>
</template>
