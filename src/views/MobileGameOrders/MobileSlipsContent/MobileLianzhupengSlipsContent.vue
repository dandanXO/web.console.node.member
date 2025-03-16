<script setup lang="ts">
import { computed } from 'vue'
import type { Order, OrderDataType, Slip } from '@/types'

interface Props {
  order: Order<OrderDataType<Array<{ data: { sets: string[][]; amount: string } }>>>
  slips: Slip[]
}

const props = defineProps<Props>()

const reqSlip = computed(() => props.order.data?.slips[0])
</script>
<template>
  <div class="flex items-center gap-1">
    <span class="font-medium text-txt-card-base">連二星/</span>
    <span class="min-w-[20px] font-medium text-wave-blue">
      {{ reqSlip?.data.sets[0].join(', ') }}
    </span>
  </div>

  <div class="flex items-center gap-1">
    <span class="font-medium text-txt-card-base">組三星/</span>
    <span class="min-w-[20px] font-medium text-wave-blue">
      {{ reqSlip?.data.sets[0].join(', ') }}
    </span>
  </div>
</template>
