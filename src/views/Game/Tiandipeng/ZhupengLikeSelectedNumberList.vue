<script setup lang="ts">
import { computed } from 'vue'

import { useTiandipengPlayStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'

const props = defineProps<{ index: number; title?: string }>()

const selfPlayStore = useTiandipengPlayStore()

const selectedNumbers = computed(() => selfPlayStore.getPillarNumbers(props.index))
</script>

<template>
  <div
    v-if="selectedNumbers.length"
    class="flex items-center gap-[10px] border-b border-bw-100 py-[5px]"
  >
    <div
      class="flex h-[18px] items-center justify-center rounded-full bg-[#727272] px-[9px] font-arial text-[11px] font-bold text-white"
      :class="{ 'min-w-[18px]': !title, 'px-[9px]': title }"
    >
      {{ title ?? index + 1 }}
    </div>

    <div class="flex flex-1 flex-wrap">
      <div v-for="(number, index) in selectedNumbers" :key="number">
        <span class="font-bold">{{ padLeadingZero(number, 2) }}</span>
        <span v-if="index < selectedNumbers.length - 1">,</span>
      </div>
    </div>
  </div>
</template>
