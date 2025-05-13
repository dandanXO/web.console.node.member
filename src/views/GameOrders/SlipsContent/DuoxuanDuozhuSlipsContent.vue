<script setup lang="ts">
import { computed } from 'vue'
import type { Order, OrderDataType } from '@/types'
import { MIN_SHOWING_SLIPS_COUNT } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  order: Order<OrderDataType<Array<{ data: { set: string[]; amount: string } }>>>
  showAll?: boolean
}

const props = defineProps<Props>()

const visibleSlips = computed(() =>
  props.showAll ? props.order.slips : props.order.slips.slice(0, MIN_SHOWING_SLIPS_COUNT),
)
</script>
<template>
  <div v-for="slip in visibleSlips" :key="slip.id" class="flex items-center gap-[3px] font-medium">
    <!-- 組合 -->
    <div class="flex items-center font-medium text-wave-blue">
      {{ slip.data.data?.set?.join(',') }}
    </div>

    <!-- 分隔符 -->
    <span>@</span>

    <!-- 中獎倍率 -->
    <span class="text-wave-red">
      {{ slip.reward_rate ? toFixedWithoutTrailingZero(slip.reward_rate, 2) : '-' }}
    </span>

    <!-- 下注金額 -->
    <span class="text-txt-base">${{ slip.amount ?? '-' }}</span>
  </div>
</template>
