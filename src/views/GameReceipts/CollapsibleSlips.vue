<script setup lang="ts">
import { ref, computed } from 'vue'

import type { Order } from '@/types'

interface Props {
  order: Order
}

const props = defineProps<Props>()

const MIN_SLIPS_COUNT = 5
const visibleSlips = computed(() =>
  showMoreButton.value ? props.order.slips.slice(0, MIN_SLIPS_COUNT) : props.order.slips,
)
const showAll = ref(false)
const showMoreButton = computed(() => props.order.slips.length > MIN_SLIPS_COUNT && !showAll.value)

const showAllSlips = () => {
  showAll.value = true
}
</script>

<template>
  <div class="flex flex-col">
    <div
      v-for="slip in visibleSlips"
      :key="slip.id"
      class="inline-grid grid-cols-[repeat(4,min-content)] gap-[3px]"
    >
      <span class="min-w-[20px] text-[15px] font-[500] text-wave-blue">
        {{ slip.data.number }}
      </span>
      <span class="">@</span>
      <span class="text-[15px] font-[500] text-wave-red">7.98</span>
      <span class="text-[14px] font-[500] text-txt-base"> ${{ slip.data.amount }} </span>
    </div>
    <button
      v-if="showMoreButton"
      @click="showAllSlips"
      class="more-icon mt-[5px] h-[14px] w-[28px] bg-white"
    ></button>
    <div class="mt-[15px] text-[13px] font-[700] text-wave-blue">
      {{ $t('gameReceipts.total') }} {{ order.slips.length }} {{ $t('gameReceipts.bets') }}
    </div>
  </div>
</template>

<style lang="scss" scoped>
.more-icon {
  background-image: url('/src/assets/images/more-icon.svg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  &:hover {
    background-image: url('/src/assets/images/more-icon-hover.svg');
  }
}
</style>
