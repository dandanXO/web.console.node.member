<script setup lang="ts">
import type { Order, OrderDataType, Slip } from '@/types'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  order: Order<OrderDataType>
  slips: Slip[]
}

defineProps<Props>()
</script>
<template>
  <div v-for="slip in slips" :key="slip.id" class="flex items-center gap-[3px]">
    <!-- 球號 -->
    <span class="min-w-[20px] text-[15px] font-[500] text-wave-blue">
      {{ $t(`shuangmian.${slip.data.data!.symbol}`) }}
    </span>

    <!-- 分隔符 -->
    <span>@</span>

    <!-- 中獎倍率 -->
    <span class="text-[15px] font-[500] text-wave-red">
      {{ slip.reward_rate ? toFixedWithoutTrailingZero(slip.reward_rate, 2) : '-' }}
    </span>

    <!-- 下注金額 -->
    <span class="text-[14px] font-[500] text-txt-base"> ${{ slip.amount ?? '-' }} </span>
  </div>
</template>
