<script setup lang="ts">
import { computed, markRaw } from 'vue'
import type { Order, OrderDataType } from '@/types'
import { MIN_SHOWING_SLIPS_COUNT } from '@/utils/constants'

import {
  DefaultSlipsContent,
  QiuseSlipsContent,
  ShuangmianSlipsContent,
  LianpengSlipsContent,
  LianzhupengSlipsContent,
  ZhupengSlipsContent,
  DuoxuanFuxuanSlipsContent,
  TiandipengSlipsContent,
} from './SlipsContent'

interface Props {
  order: Order<OrderDataType<any>>
}

interface Emits {
  (e: 'openOrderSlipsModal', order: Order<OrderDataType<any>>): void
}

const props = defineProps<Props>()

const emit = defineEmits<Emits>()

const playId = computed(() => props.order.data!.play_id)

const currentComponent = computed(() => {
  switch (true) {
    case playId.value === 'QIUSE':
      return markRaw(QiuseSlipsContent)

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

/** 是否每一注單的下注金額都相同 (星碰、特串、多選等等) */
const hasSameSlipAmount = computed(() => {
  const hasSets = props.order.data?.slips[0]?.data.sets?.length
  const hasSet = props.order.data?.slips[0]?.data.set?.length
  return hasSets || hasSet
})
</script>

<template>
  <div class="flex flex-col">
    <component :is="currentComponent" :order="order" />
    <div
      v-if="(order.slips_total ?? 0) > MIN_SHOWING_SLIPS_COUNT"
      class="font-medium text-txt-card-base"
    >
      ⋯
    </div>

    <!-- 碰類玩法顯示 下注金額*注數 -->
    <div v-if="hasSameSlipAmount" class="mt-[5px] font-bold">
      <span class="text-txt-base">$</span>
      <!-- 每注的下注金額都相同 -->
      <span class="text-txt-base">{{ order.data?.slips[0].data.amount ?? '-' }}</span>
      <span class="mx-0.5 text-txt-base">X</span>
      <!-- Todo: 投注明細彈窗 SlipsDetailModal -->
      <span
        class="cursor-pointer text-wave-blue underline underline-offset-2"
        @click="emit('openOrderSlipsModal', props.order)"
      >
        {{ order.slips_total }}
      </span>
      <span class="text-wave-blue">{{ $t('gameOrders.bets') }}</span>
      <span class="mx-0.5 text-txt-base">=</span>
      <span class="text-txt-attention">
        ${{ order.amount ? parseFloat(order.amount).toLocaleString() : '-' }}
      </span>
    </div>

    <div v-else class="mt-[5px] font-bold">
      <span class="mr-1 text-wave-blue">
        {{ $t('gameOrders.total') }}
        <!-- Todo: 投注明細彈窗 SlipsDetailModal -->
        <span
          class="cursor-pointer underline underline-offset-2"
          @click="emit('openOrderSlipsModal', props.order)"
        >
          {{ order.slips_total }}
        </span>
        {{ $t('gameOrders.bets') }}
      </span>
      <span class="text-txt-attention">
        ${{ order.amount ? parseFloat(order.amount).toLocaleString() : '-' }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
