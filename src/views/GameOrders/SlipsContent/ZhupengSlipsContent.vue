<script setup lang="ts">
import { computed } from 'vue'
import type { Order, OrderDataType } from '@/types'
import { MIN_SHOWING_SLIPS_COUNT } from '@/utils/constants'

interface Props {
  order: Order<OrderDataType<Array<{ data: { sets: string[][]; amount: string } }>>>
  showAll?: boolean
  isMobile?: boolean
}

const props = defineProps<Props>()

const reqSlip = computed(() => props.order.data?.slips[0])

const visibleSets = computed(() =>
  props.showAll
    ? reqSlip.value?.data.sets
    : reqSlip.value?.data.sets.slice(0, MIN_SHOWING_SLIPS_COUNT),
)
</script>
<template>
  <div
    class="flex items-center gap-1 font-medium"
    v-for="(set, setIdx) in visibleSets"
    :key="setIdx"
  >
    <div class="self-star flex" :class="isMobile ? 'text-bw-100' : 'text-txt-card-base'">
      {{ $t('xingpengBetDashboard.zhu') }}{{ setIdx + 1 }}/
    </div>
    <div class="flex-1 text-[13px]">
      {{ set.join(', ') }}
    </div>
  </div>
</template>
