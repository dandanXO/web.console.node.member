<script setup lang="ts">
import { computed, markRaw, type Component } from 'vue'

import { usePlayTypeText } from '@/composables'
import type { Order, OrderDataType } from '@/types'

import {
  MobileDefaultSlipsContent,
  MobileQiuseSlipsContent,
  MobileShuangmianSlipsContent,
  MobileLianpengSlipsContent,
  MobileLianzhupengSlipsContent,
  MobileZhupengSlipsContent,
} from './MobileSlipsContent'

interface Props {
  order: Order<OrderDataType>
}

const props = defineProps<Props>()

const SlipsContentComponentMap: Partial<Record<string, Component>> = {
  QIUSE: markRaw(MobileQiuseSlipsContent),
  // Shuangmian
  QUANCHE_SHUANGMIAN: markRaw(MobileShuangmianSlipsContent),
  TEMA_SHUANGMIAN: markRaw(MobileShuangmianSlipsContent),
  ZHENGMA_SHUANGMIAN: markRaw(MobileShuangmianSlipsContent),
  // Lianpeng
  XINGPENG2_LIANPENG: markRaw(MobileLianpengSlipsContent),
  XINGPENG3_LIANPENG: markRaw(MobileLianpengSlipsContent),
  XINGPENG4_LIANPENG: markRaw(MobileLianpengSlipsContent),
  XINGPENG5_LIANPENG: markRaw(MobileLianpengSlipsContent),
  TIANDIPENG2_LIANPENG: markRaw(MobileLianpengSlipsContent),
  TIANDIPENG3_LIANPENG: markRaw(MobileLianpengSlipsContent),
  TIANDIPENG4_LIANPENG: markRaw(MobileLianpengSlipsContent),
  // Zhupeng
  XINGPENG2_ZHUPENG: markRaw(MobileZhupengSlipsContent),
  XINGPENG3_ZHUPENG: markRaw(MobileZhupengSlipsContent),
  XINGPENG4_ZHUPENG: markRaw(MobileZhupengSlipsContent),
  XINGPENG5_ZHUPENG: markRaw(MobileZhupengSlipsContent),
  TIANDIPENG2_ZHUPENG: markRaw(MobileZhupengSlipsContent),
  TIANDIPENG3_ZHUPENG: markRaw(MobileZhupengSlipsContent),
  TIANDIPENG4_ZHUPENG: markRaw(MobileZhupengSlipsContent),
  // Lianzhupeng
  XINGPENG3_LIANZHUPENG: markRaw(MobileLianzhupengSlipsContent),
}

const { getPlayTypeText } = usePlayTypeText()

const playId = computed(() => props.order.data!.play_id)

const currentComponent = computed(
  () => SlipsContentComponentMap[playId.value] ?? markRaw(MobileDefaultSlipsContent),
)
</script>

<template>
  <div class="text-bw-100">
    <div class="flex justify-start">
      {{ getPlayTypeText(order) }}
    </div>

    <component :is="currentComponent" :order="order" />
  </div>
</template>
