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
  <div
    class="flex items-center gap-1 font-medium"
    v-for="(set, setIdx) in reqSlip?.data.sets"
    :key="setIdx"
  >
    <span>{{ $t('xingpengBetDashboard.zhu') }}{{ setIdx + 1 }}/</span>
    <span class="flex-1 text-[13px] text-txt-plateB">
      {{ set.join(', ') }}
    </span>
  </div>
</template>
