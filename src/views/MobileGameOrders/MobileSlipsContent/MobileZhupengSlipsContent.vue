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
  <div class="flex items-center gap-1" v-for="(set, setIdx) in reqSlip?.data.sets" :key="setIdx">
    <span class="font-medium text-txt-card-base">柱{{ setIdx + 1 }}/</span>
    <span class="text-[13px] font-medium text-wave-blue">
      {{ set.join(', ') }}
    </span>
  </div>
</template>
