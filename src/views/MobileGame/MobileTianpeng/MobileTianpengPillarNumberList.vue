<script setup lang="ts">
import { computed } from 'vue'

import { useGameStore } from '@/stores'
import { padLeadingZero } from '@/utils/numbers'

const props = defineProps<{ index: number; title?: string }>()

const gameStore = useGameStore()

const selectedNumbers = computed(() => gameStore.getPillarNumbers(props.index))
</script>

<template>
  <div
    v-if="selectedNumbers.length"
    class="mobile-tianzhupeng-pillar-number-list flex items-center gap-2.5 py-[5px]"
  >
    <div
      class="flex h-5 items-center justify-center rounded-full bg-[#727272] font-arial text-xs font-bold text-white"
      :class="{ 'w-5': !title, 'px-2.5': title }"
    >
      {{ title ?? index + 1 }}
    </div>

    <div class="flex flex-1 flex-wrap items-center">
      <div
        v-for="(number, index) in selectedNumbers"
        :key="number"
        class="pt-px font-arial text-[16px] font-bold leading-none text-[#FFEC87]"
      >
        <span>{{ padLeadingZero(number, 2) }}</span>
        <span v-if="index < selectedNumbers.length - 1" class="mr-px">,</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-tianzhupeng-pillar-number-list:not(:last-of-type) {
  border-bottom: 1px solid #666;
}
</style>
