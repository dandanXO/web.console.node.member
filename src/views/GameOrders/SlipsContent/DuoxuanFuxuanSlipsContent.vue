<script setup lang="ts">
import { computed } from 'vue'
import type { Order, OrderDataType } from '@/types'

interface Props {
  order: Order<OrderDataType<Array<{ data: { set: string[][]; amount: string } }>>>
}

const props = defineProps<Props>()

const reqSlip = computed(() => props.order.data?.slips[0])
const reqSlips = computed(() => props.order?.slips)

const formatRewardRate = (rate?: Number | string) => {
  const num = rate ? parseFloat(rate as string) : 0
  return isNaN(num) ? 'N/A' : num.toFixed(2)
}
</script>
<template>
  <div
    v-for="(slip, index) in reqSlips.slice(0, 3)"
    :key="index"
    class="flex items-center gap-[3px] font-medium"
  >
    <span class="min-w-[20px] text-wave-blue">{{ slip.data?.data?.set?.join(',') }}</span>
    <!-- 分隔符 -->
    <span>@</span>
    <span class="text-wave-red">{{ formatRewardRate(slip?.reward_rate) }}</span>

    <span class="text-txt-base"> ${{ slip.amount ?? '-' }}</span>
  </div>
</template>
