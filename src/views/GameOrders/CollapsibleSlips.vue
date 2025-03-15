<script setup lang="ts">
import { ref, computed, markRaw, type Component } from 'vue'

import type { Order, OrderDataType } from '@/types'

import {
  DefaultSlipsContent,
  QiuseSlipsContent,
  ShuangmianSlipsContent,
  LianzhupengSlipsContent,
} from './SlipsContent'
import LianpengSlipsContent from './SlipsContent/LianpengSlipsContent.vue'
import ZhupengSlipsContent from './SlipsContent/ZhupengSlipsContent.vue'

interface Props {
  order: Order<OrderDataType>
}

const props = defineProps<Props>()

const MIN_SLIPS_COUNT = 5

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

const showAll = ref(false)

const playId = computed(() => props.order.data!.play_id)

const currentComponent = computed(
  () => SlipsContentComponentMap[playId.value] ?? markRaw(DefaultSlipsContent),
)

const showMoreButton = computed(() => props.order.slips.length > MIN_SLIPS_COUNT && !showAll.value)

const visibleSlips = computed(() =>
  showMoreButton.value ? props.order.slips.slice(0, MIN_SLIPS_COUNT) : props.order.slips,
)

const showAllSlips = () => {
  showAll.value = true
}
</script>

<template>
  <div class="flex flex-col">
    <component :is="currentComponent" :order="order" :slips="visibleSlips" />

    <button
      v-if="showMoreButton"
      @click="showAllSlips"
      class="more-icon mt-[5px] h-[14px] w-7 bg-white"
    ></button>

    <div class="mt-[15px] font-bold text-wave-blue">
      {{ $t('gameOrders.total') }} {{ order.slips.length }} {{ $t('gameOrders.bets') }}
    </div>
  </div>
</template>

<style lang="scss" scoped>
.more-icon {
  background-image: url('@/assets/images/more-icon.svg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  &:hover {
    background-image: url('@/assets/images/more-icon-hover.svg');
  }
}
</style>
