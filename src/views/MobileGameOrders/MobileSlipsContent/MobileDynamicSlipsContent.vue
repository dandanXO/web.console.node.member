<script setup lang="ts">
import { computed, markRaw } from 'vue'

import { usePlayTypeText } from '@/composables'
import type { Order, OrderDataType } from '@/types'

import MobileDefaultSlipsContent from './MobileDefaultSlipsContent.vue'
import MobileQiuseSlipsContent from './MobileQiuseSlipsContent.vue'
import MobileShuangmianSlipsContent from './MobileShuangmianSlipsContent.vue'
import MobileTiandipengSlipsContent from './MobileTiandipengSlipsContent.vue'
import MobileLianpengSlipsContent from './MobileLianpengSlipsContent.vue'
import MobileLianzhupengSlipsContent from './MobileLianzhupengSlipsContent.vue'
import MobileZhupengSlipsContent from './MobileZhupengSlipsContent.vue'
import MobileDuoxuanFuxuanSlipsContent from './MobileDuoxuanFuxuanSlipsContent.vue'
import MobileTaihaoTewei3SlipsContent from './MobileTaihaoTewei3SlipsContent.vue'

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
      return markRaw(MobileTaihaoTewei3SlipsContent)

    case playId.value.startsWith('DUOXUAN'):
      return markRaw(MobileDuoxuanFuxuanSlipsContent)

    case playId.value.endsWith('_SHUANGMIAN'):
      return markRaw(MobileShuangmianSlipsContent)

    case playId.value.startsWith('TIANDIPENG'):
      return markRaw(MobileTiandipengSlipsContent)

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
