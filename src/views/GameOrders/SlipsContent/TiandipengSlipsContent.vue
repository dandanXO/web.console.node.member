<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Order, OrderDataType } from '@/types'
import { MIN_SHOWING_SLIPS_COUNT } from '@/utils/constants'

interface Props {
  order: Order<OrderDataType<Array<{ data: { sets: string[][]; amount: string } }>>>
  showAll?: boolean
  isMobile?: boolean
}

const props = defineProps<Props>()
const { t } = useI18n()

const reqSlip = computed(() => props.order.data?.slips[0])

const isLianpeng = computed(() => props.order.data?.play_id?.endsWith('_LIANPENG'))

const getZhuLabel = (index: number) => {
  if (index === 0) return t('tiandipengPillarPicker.tema')
  return isLianpeng.value
    ? t('tiandipengPillarPicker.zhengma')
    : t('tiandipengPillarPicker.zhu') + index
}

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
    <div class="flex self-start" :class="isMobile ? 'text-bw-100' : 'text-txt-card-base'">
      {{ getZhuLabel(setIdx) }}/
    </div>
    <div class="flex-1 text-[13px]">
      {{ set.join(', ') }}
    </div>
  </div>
</template>
