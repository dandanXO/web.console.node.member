<script setup lang="ts">
import { computed, markRaw } from 'vue'

import { usePlayTypeText } from '@/composables'
import type { Order, OrderDataType } from '@/types'

import {
  MobileDefaultSlipsContent,
  MobileQiuseSlipsContent,
  MobileShuangmianSlipsContent,
  MobileLianpengSlipsContent,
  MobileLianzhupengSlipsContent,
  MobileZhupengSlipsContent,
  MobileDuoxuanFuxuanSlipsContent,
  MobileTaihoaTewei3SlipsContent,
} from './MobileSlipsContent'

interface Props {
  order: Order<OrderDataType<any>>
}

const props = defineProps<Props>()

const { getPlayTypeText } = usePlayTypeText()

const playId = computed(() => props.order.data!.play_id)

const currentComponent = computed(() => {
  switch (true) {
    case playId.value === 'QIUSE':
      return markRaw(MobileQiuseSlipsContent)

    case playId.value === 'TEWEI3' || playId.value === 'TAIHAO':
      return markRaw(MobileTaihoaTewei3SlipsContent)

    case playId.value.startsWith('DUOXUAN'):
      return markRaw(MobileDuoxuanFuxuanSlipsContent)

    case playId.value.endsWith('_SHUANGMIAN'):
      return markRaw(MobileShuangmianSlipsContent)

    case playId.value.endsWith('_LIANPENG'):
      return markRaw(MobileLianpengSlipsContent)

    case playId.value.endsWith('_ZHUPENG'):
      return markRaw(MobileZhupengSlipsContent)

    case playId.value.endsWith('_LIANZHUPENG'):
      return markRaw(MobileLianzhupengSlipsContent)

    default:
      return markRaw(MobileDefaultSlipsContent)
  }
})
</script>

<template>
  <div class="text-bw-100">
    <div class="flex justify-start">
      {{ getPlayTypeText(order) }}
    </div>

    <component :is="currentComponent" :order="order" />
  </div>
</template>
