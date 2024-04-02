<script setup lang="ts">
import { computed } from 'vue'

import { ballColorSets } from '@/utils/constants'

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
  <div :class="`bg-${ballColor}`">Ball {{ ballIndex }}</div>
</template>
