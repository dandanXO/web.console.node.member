<script setup lang="ts">
import { computed } from 'vue'
import type { Order, OrderDataType } from '@/types'

interface Props {
  order: Order<OrderDataType<Array<{ data: { sets: string[][]; amount: string } }>>>
}

const props = defineProps<Props>()

const reqSlip = computed(() => props.order.data?.slips[0])
</script>
<template>
  <div class="flex items-center gap-1 font-medium">
    <span class="self-start text-txt-card-base">{{ $t('xingpengBetDashboard.lian2xing') }}/</span>
    <span class="min-w-[20px] flex-1 text-wave-blue">
      {{ reqSlip?.data.sets[0].join(', ') }}
    </span>
  </div>

  <div class="flex items-center gap-1 font-medium">
    <span class="self-start text-txt-card-base">{{ $t('xingpengBetDashboard.zhu3xing') }}/</span>
    <span class="min-w-[20px] flex-1 text-wave-blue">
      {{ reqSlip?.data.sets[1].join(', ') }}
    </span>
  </div>
</template>
