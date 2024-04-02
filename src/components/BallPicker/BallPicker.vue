<script setup lang="ts">
import { computed } from 'vue'

import { ballColorSets } from '@/utils/constants'
import { getTwoDigitsNumString } from '@/utils/numbers'

interface Props {
  ballIndex: number
}

const { ballIndex } = defineProps<Props>()

// Map to Tailwind theme colors
const ballColor = computed<string>(() => {
  if (ballColorSets.red.has(ballIndex)) {
    return 'txt-attention'
  } else if (ballColorSets.blue.has(ballIndex)) {
    return 'wave-blue'
  } else {
    return 'wave-green'
  }
})
</script>
<template>
  <div class="flex items-center justify-start gap-3 p-1">
    <div
      class="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[20px] font-[700]"
      :class="`bg-${ballColor}`"
    >
      {{ getTwoDigitsNumString(ballIndex) }}
    </div>

    <!-- retain rate -->
    <div>72.4</div>

    <div class="ml-auto">
      <!-- max bet cap -->
      <div>Max bet</div>

      <!-- units input field -->
      <div>Units input</div>
    </div>
  </div>
</template>
