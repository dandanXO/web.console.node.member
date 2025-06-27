<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Order, OrderDataType } from '@/types'

interface Props {
  order: Order<OrderDataType<Array<{ data: { sets: string[][]; amount: string } }>>>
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
</script>
<template>
  <div
    class="flex items-center gap-1 font-medium"
    v-for="(set, setIdx) in reqSlip?.data.sets"
    :key="setIdx"
  >
    <div class="flex self-start">{{ getZhuLabel(setIdx) }}/</div>
    <div class="flex-1 text-txt-plateB">
      {{ set.join(', ') }}
    </div>
  </div>
</template>
