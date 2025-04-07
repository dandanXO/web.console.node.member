<script setup lang="ts">
import { computed } from 'vue'
import type { Order, OrderDataType } from '@/types'

interface Props {
  order: Order<OrderDataType<Array<{ data: { set: string[][]; amount: string } }>>>
}

const props = defineProps<Props>()

const reqSlip = computed(() => props.order.data?.slips[0])
</script>
<template>
  <div class="flex items-center font-medium text-txt-plateB">
    {{ reqSlip?.data.set.join(', ') }}
  </div>
</template>
