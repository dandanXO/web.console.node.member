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
  <div class="flex items-center gap-1 font-medium">
    <span>{{ $t('xingpengBetDashboard.lian2xing') }}/</span>
    <span class="min-w-[20px] flex-1 text-txt-plateB">
      {{ reqSlip?.data.sets[0].join(', ') }}
    </span>
  </div>

  <div class="flex items-center gap-1 font-medium">
    <span>{{ $t('xingpengBetDashboard.zhu3xing') }}/</span>
    <span class="min-w-[20px] flex-1 text-txt-plateB">
      {{ reqSlip?.data.sets[0].join(', ') }}
    </span>
  </div>
</template>
