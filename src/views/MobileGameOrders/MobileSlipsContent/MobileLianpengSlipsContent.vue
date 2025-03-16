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
  <div class="flex items-center gap-1 text-wave-blue">
    {{ reqSlip?.data.sets[0].join(', ') }}
  </div>
</template>
