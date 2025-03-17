<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Order, OrderDataType } from '@/types'
import { MIN_SHOWING_SLIPS_COUNT } from '@/utils/constants'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

interface Props {
  order: Order<OrderDataType>
}

const props = defineProps<Props>()

const showAll = ref(false)

const showMoreButton = computed(() => props.order.slips.length > MIN_SHOWING_SLIPS_COUNT)

const visibleSlips = computed(() =>
  showMoreButton.value && !showAll.value
    ? props.order.slips.slice(0, MIN_SHOWING_SLIPS_COUNT)
    : props.order.slips,
)
</script>
<template>
  <div v-for="slip in visibleSlips" :key="slip.id" class="flex items-center gap-[3px]">
    <!-- 球號 -->
    <span class="min-w-[20px] font-medium text-wave-blue">
      {{ $t(`shuangmian.${slip.data.data!.symbol}`) }}
    </span>

    <!-- 分隔符 -->
    <span>@</span>

    <!-- 中獎倍率 -->
    <span class="font-medium text-wave-red">
      {{ slip.reward_rate ? toFixedWithoutTrailingZero(slip.reward_rate, 2) : '-' }}
    </span>

    <!-- 下注金額 -->
    <span class="font-medium text-txt-base"> ${{ slip.amount ?? '-' }} </span>
  </div>

  <button
    v-if="showMoreButton"
    @click="showAll = !showAll"
    class="my-1 flex h-[25px] w-fit items-center rounded-[20px] bg-wave-gray px-3 py-1.5 text-white"
  >
    {{ showAll ? $t('actions.collapse') : $t('actions.expand') }}
  </button>
</template>
