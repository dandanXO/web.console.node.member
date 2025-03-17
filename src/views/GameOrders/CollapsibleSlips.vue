<script setup lang="ts">
import { computed, markRaw, type Component } from 'vue'
import type { Order, OrderDataType } from '@/types'

import {
  DefaultSlipsContent,
  QiuseSlipsContent,
  ShuangmianSlipsContent,
  LianpengSlipsContent,
  LianzhupengSlipsContent,
  ZhupengSlipsContent,
} from './SlipsContent'

interface Props {
  order: Order<OrderDataType>
}

const props = defineProps<Props>()

const SlipsContentComponentMap: Partial<Record<string, Component>> = {
  QIUSE: markRaw(QiuseSlipsContent),
  // Shuangmian
  QUANCHE_SHUANGMIAN: markRaw(ShuangmianSlipsContent),
  TEMA_SHUANGMIAN: markRaw(ShuangmianSlipsContent),
  ZHENGMA_SHUANGMIAN: markRaw(ShuangmianSlipsContent),
  // Lianpeng
  XINGPENG2_LIANPENG: markRaw(LianpengSlipsContent),
  XINGPENG3_LIANPENG: markRaw(LianpengSlipsContent),
  XINGPENG4_LIANPENG: markRaw(LianpengSlipsContent),
  XINGPENG5_LIANPENG: markRaw(LianpengSlipsContent),
  TIANDIPENG2_LIANPENG: markRaw(LianpengSlipsContent),
  TIANDIPENG3_LIANPENG: markRaw(LianpengSlipsContent),
  TIANDIPENG4_LIANPENG: markRaw(LianpengSlipsContent),
  // Zhupeng
  XINGPENG2_ZHUPENG: markRaw(ZhupengSlipsContent),
  XINGPENG3_ZHUPENG: markRaw(ZhupengSlipsContent),
  XINGPENG4_ZHUPENG: markRaw(ZhupengSlipsContent),
  XINGPENG5_ZHUPENG: markRaw(ZhupengSlipsContent),
  TIANDIPENG2_ZHUPENG: markRaw(ZhupengSlipsContent),
  TIANDIPENG3_ZHUPENG: markRaw(ZhupengSlipsContent),
  TIANDIPENG4_ZHUPENG: markRaw(ZhupengSlipsContent),
  // Lianzhupeng
  XINGPENG3_LIANZHUPENG: markRaw(LianzhupengSlipsContent),
}

const playId = computed(() => props.order.data!.play_id)

const currentComponent = computed(
  () => SlipsContentComponentMap[playId.value] ?? markRaw(DefaultSlipsContent),
)
</script>

<template>
  <div class="flex flex-col">
    <component :is="currentComponent" :order="order" />

    <div class="font-bold">
      <span class="mr-1 text-wave-blue">
        {{ $t('gameOrders.total') }}
        <!-- Todo: 投注明細彈窗 SlipsDetailModal -->
        <span class="underline underline-offset-2">{{ order.slips.length }}</span>
        {{ $t('gameOrders.bets') }}
      </span>
      <span class="text-txt-attention">
        ${{ order.amount ? parseFloat(order.amount).toLocaleString() : '-' }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
