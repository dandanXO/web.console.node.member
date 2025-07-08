<script setup lang="ts">
import type { Order, OrderDataType, Slip } from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  order: Order<OrderDataType<{ data: Slip }>>
}

const props = defineProps<Props>()

console.log(props.order.data?.slips)
</script>
<template>
  <div class="inline-grid w-full grid-cols-3 py-[5px]">
    <div
      v-for="(slip, slipIndex) in order.data?.slips"
      :key="slipIndex"
      class="flex items-center gap-0.5 whitespace-nowrap font-medium"
    >
      <!-- 球號 -->
      <span class="text-txt-plateB">
        {{ $t(`qiuse.${slip.data?.symbol}`) }}
      </span>

      <!-- 分隔符 -->
      <span>@</span>

      <!-- 中獎倍率 -->
      <span class="text-wave-red">
        {{ slip.reward_rate ? toFixedWithoutTrailingZero(slip.reward_rate, 2) : '-' }}
      </span>

      <!-- 下注金額 -->
      <span>${{ slip.data.amount ?? '-' }}</span>
    </div>
  </div>
</template>
