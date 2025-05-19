<script setup lang="ts">
import { padLeadingZero } from '@/utils/numbers'

defineProps<{ index: number; title?: string; numbers?: number[] }>()
</script>

<template>
  <div
    v-if="numbers?.length"
    class="mobile-zhupeng-pillar-number-list flex items-center gap-2.5 py-[5px]"
  >
    <div
      class="flex h-5 items-center justify-center rounded-full bg-[#727272] font-arial text-xs font-bold text-white"
      :class="{ 'w-5': !title, 'px-2.5': title }"
    >
      {{ title ?? index + 1 }}
    </div>

    <div class="flex flex-1 flex-wrap items-center">
      <div
        v-for="(number, index) in numbers"
        :key="number"
        class="pt-px font-arial text-[16px] font-bold leading-none text-[#FFEC87]"
      >
        <span>{{ padLeadingZero(number, 2) }}</span>
        <span v-if="index < numbers.length - 1" class="mr-1">,</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.mobile-zhupeng-pillar-number-list:not(:last-of-type) {
  border-bottom: 1px solid #666;
}
</style>
