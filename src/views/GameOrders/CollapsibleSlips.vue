<script setup lang="ts">
import { ref, computed, markRaw } from 'vue'

import type { Order, OrderDataType } from '@/types'

import {
  DefaultSlipsContent,
  QiuseSlipsContent,
  ShuangmianSlipsContent,
  LianzhupengSlipsContent,
} from './SlipsContent'

interface Props {
  order: Order<OrderDataType>
}

const props = defineProps<Props>()

const MIN_SLIPS_COUNT = 5

const SlipsContentComponentMap: Partial<Record<string, typeof DefaultSlipsContent>> = {
  QIUSE: markRaw(QiuseSlipsContent),
  QUANCHE_SHUANGMIAN: markRaw(ShuangmianSlipsContent),
  TEMA_SHUANGMIAN: markRaw(ShuangmianSlipsContent),
  ZHENGMA_SHUANGMIAN: markRaw(ShuangmianSlipsContent),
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

// const getSlipBallText = (slip: Slip) => {
//   const playId = props.order.slips[0].play_id
//   const slipData = slip.data?.data
//   switch (playId) {
//     case 'QIUSE':
//       return t(`qiuse.${slipData?.symbol}`)
//     case 'QUANCHE_SHUANGMIAN':
//     case 'TEMA_SHUANGMIAN':
//     case 'ZHENGMA_SHUANGMIAN':
//       return t(`shuangmian.${slipData?.symbol}`)
//     case 'XINGPENG3':
//     default:
//       return slipData?.number
//   }
// }
</script>

<template>
  <div class="flex flex-col">
    <component :is="currentComponent" :order="order" :slips="visibleSlips" />
    <button
      v-if="showMoreButton"
      @click="showAllSlips"
      class="more-icon mt-[5px] h-[14px] w-[28px] bg-white"
    ></button>
    <div class="mt-[15px] text-[13px] font-[700] text-wave-blue">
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
