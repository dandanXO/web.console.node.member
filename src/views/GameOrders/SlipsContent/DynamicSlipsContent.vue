<script setup lang="ts">
import { computed, markRaw } from 'vue'
import type { Order, OrderDataType } from '@/types'

import DefaultSlipsContent from './DefaultSlipsContent.vue'
import ShuangmianSlipsContent from './ShuangmianSlipsContent.vue'
import QiuseSlipsContent from './QiuseSlipsContent.vue'
import LianpengSlipsContent from './LianpengSlipsContent.vue'
import ZhupengSlipsContent from './ZhupengSlipsContent.vue'
import LianzhupengSlipsContent from './LianzhupengSlipsContent.vue'
import DuoxuanFuxuanSlipsContent from './DuoxuanFuxuanSlipsContent.vue'
import TiandipengSlipsContent from './TiandipengSlipsContent.vue'
import TaihaoTewei3SlipsContent from './TaihaoTewei3SlipsContent.vue'

interface Props {
  order: Order<OrderDataType<any>>
}

const props = defineProps<Props>()

const playId = computed(() => props.order.data!.play_id)

const currentComponent = computed(() => {
  switch (true) {
    case playId.value === 'QIUSE':
      return markRaw(QiuseSlipsContent)

    case playId.value === 'TEWEI3' || playId.value === 'TAIHAO':
      return markRaw(TaihaoTewei3SlipsContent)

    case playId.value.startsWith('DUOXUAN'):
      return markRaw(DuoxuanFuxuanSlipsContent)

    case playId.value.endsWith('_SHUANGMIAN'):
      return markRaw(ShuangmianSlipsContent)

    case playId.value.startsWith('TIANDIPENG'):
      return markRaw(TiandipengSlipsContent)

    case playId.value.endsWith('_LIANPENG'):
      return markRaw(LianpengSlipsContent)

    case playId.value.endsWith('_ZHUPENG'):
      return markRaw(ZhupengSlipsContent)

    case playId.value.endsWith('_LIANZHUPENG'):
      return markRaw(LianzhupengSlipsContent)

    default:
      return markRaw(DefaultSlipsContent)
  }
})
</script>

<template>
  {{ playId }}
  <component :is="currentComponent" :order="order" />
</template>

<style lang="scss" scoped></style>
