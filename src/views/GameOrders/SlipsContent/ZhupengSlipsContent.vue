<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Order, OrderDataType } from '@/types'
import { MIN_SHOWING_SLIPS_COUNT } from '@/utils/constants'

interface Props {
  order: Order<OrderDataType<Array<{ data: { sets: string[][]; amount: string } }>>>
}

const props = defineProps<Props>()

const showAll = ref(false)

const reqSlip = computed(() => props.order.data?.slips[0])

const showMoreButton = computed(
  () => (reqSlip.value?.data.sets ?? []).length > MIN_SHOWING_SLIPS_COUNT,
)

const visibleSets = computed(() =>
  showMoreButton.value && !showAll.value
    ? reqSlip.value?.data.sets.slice(0, MIN_SHOWING_SLIPS_COUNT)
    : reqSlip.value?.data.sets,
)
</script>
<template>
  <div
    class="flex items-center gap-1 font-medium"
    v-for="(set, setIdx) in visibleSets"
    :key="setIdx"
  >
    <div class="flex self-start text-txt-card-base">
      {{ $t('xingpengBetDashboard.zhu') }}{{ setIdx + 1 }}/
    </div>
    <div class="flex-1 text-[13px] text-wave-blue">{{ set.join(', ') }}</div>
  </div>

  <button
    v-if="showMoreButton"
    @click="showAll = !showAll"
    class="my-1 flex h-[25px] w-fit items-center rounded-[20px] bg-wave-gray px-3 py-1.5 text-white"
  >
    {{ showAll ? $t('actions.collapse') : $t('actions.expand') }}
  </button>
</template>
