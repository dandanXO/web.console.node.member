<script setup lang="ts">
import { computed, ref } from 'vue'

import { ballColorSets } from '@/utils/constants'
import { getTwoDigitsNumString } from '@/utils/numbers'

interface Props {
  ballIndex: number
}

const { ballIndex } = defineProps<Props>()

const retainRate = ref(72.4) // TODO: From socket for individual ball number
const isRetainRateUpdated = ref(false) // TODO: From socket for individual ball number
const maxBetCap = ref(2400000) // TODO: From socket for individual ball number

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
  <!-- TODO: warning icon -->
  <!-- TODO: Selected bg -->
  <!-- TODO: Locked bg -->
  <div class="flex items-center justify-start gap-3 p-1">
    <!-- 球號 -->
    <div
      class="flex h-[32px] w-[32px] items-center justify-center rounded-full text-[20px] font-[700]"
      :class="`bg-${ballColor}`"
    >
      {{ getTwoDigitsNumString(ballIndex) }}
    </div>

    <!-- 本金 -->
    <div
      class="text-[16px] font-[700]"
      :class="isRetainRateUpdated ? `text-txt-attention` : `text-wave-blue`"
    >
      {{ retainRate }}
    </div>

    <div class="ml-auto flex flex-col items-end gap-1">
      <!-- 下注上限 -->
      <div class="text-txt-attention text-[12px] font-[400]">{{ maxBetCap }}</div>

      <!-- 車數 (單位) -->
      <div>Units input</div>
    </div>
  </div>
</template>
