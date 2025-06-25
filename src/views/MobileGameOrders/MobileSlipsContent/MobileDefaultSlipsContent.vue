<script setup lang="ts">
import type { Order, OrderDataType } from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  order: Order<OrderDataType>
}

defineProps<Props>()
</script>
<template>
  <div class="inline-grid w-full grid-cols-3 py-[5px]">
    <div
      v-for="(slip, slipIndex) in order.slips"
      :key="slipIndex"
      class="flex items-center gap-0.5 whitespace-nowrap font-medium"
    >
      <!-- 球號 -->
      <span class="text-txt-plateB">
        <template v-if="slip.data.data!.number">
          {{ slip.data.data!.number }}
        </template>
        <template v-else>
          {{ slip.data.data!.symbol }}
        </template>
      </span>

      <!-- 分隔符 -->
      <span>@</span>

      <!-- 中獎倍率 -->
      <span class="text-wave-red">
        {{ slip.reward_rate ? toFixedWithoutTrailingZero(slip.reward_rate, 2) : '-' }}
      </span>

      <!-- 下注金額 -->
      <span>${{ slip.amount ?? '-' }}</span>
    </div>
  </div>
</template>
