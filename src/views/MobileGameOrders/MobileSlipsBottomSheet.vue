<script setup lang="ts">
import dayjs from 'dayjs'
import BigNumber from 'bignumber.js'
import { computed, onMounted, watch } from 'vue'

import type { Order, OrderDataType, OrderStatus, Slip } from '@/types'
import { MobileBottomSheet } from '@/components/MobileBottomSheet'
import OrderSlipsModalBetContentSummaryCell from '@/components/OrderSlipsModalBetContentSummaryCell'
import { usePlayTypeText } from '@/composables'
import { useOrderSlips } from '@/composables/useOrderSlips'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'
import { getOrderStatusClass, getOrderStatusText } from './utils'
import { getSlipResult } from '@/utils/slip'

const props = defineProps<{
  activeOrder: Order<OrderDataType> | null
}>()

defineEmits(['close'])

const { orderSlips, pagination, getOrderSlipsFromWs, bindEvents, clearOrderSlips } = useOrderSlips()

const { getPlayTypeText } = usePlayTypeText()
const playId = computed(() => props.activeOrder?.data?.play_id ?? '')
const open = computed(() => !!props.activeOrder)

const isSameSlipAmount = (order: Order<OrderDataType<any>>) => {
  const hasSets = order.data?.slips[0]?.data.sets?.length
  const hasSet = order.data?.slips[0]?.data.set?.length
  return hasSets || hasSet
}

const getSlipPotentialWin = (slip: Slip) => {
  const expectRewardAmount2 = new BigNumber(slip.expect_reward_amount_2 || 0)
  const remainAmount = new BigNumber(slip.remain_amount || 0)

  return toFixedWithoutTrailingZero(expectRewardAmount2.minus(remainAmount).toString(), 0)
}

const handleClickPrevPage = () => {
  pagination.value = {
    ...pagination.value,
    index: pagination.value.index - 1,
  }
}

const handleClickNextPage = () => {
  pagination.value = {
    ...pagination.value,
    index: pagination.value.index + 1,
  }
}

watch([() => props.activeOrder?.id, () => pagination.value.index], () => {
  if (props.activeOrder?.id) {
    getOrderSlipsFromWs({
      orderId: props.activeOrder.id,
      page: pagination.value.index,
    })
  }
})

watch(open, () => {
  if (!open.value) {
    clearOrderSlips()
  }
})

onMounted(() => {
  bindEvents()
})
</script>

<template>
  <MobileBottomSheet :open="open" title="注數列表" @close="$emit('close')">
    <div v-if="activeOrder" class="last:border-b last:border-[#646464]">
      <div class="bg-[#262626] font-noto-sans-tc text-[12px]" colspan="6">
        <div class="py-[8px] pl-[27px] pr-[8px]">
          <div class="flex flex-col">
            <div class="flex justify-between py-[5px]">
              <div class="font-noto-sans-tc text-[12px] text-white">
                {{ $t(`games.${activeOrder.game?.id}`) }}
                <span class="font-roboto font-[700] text-[#FFF7CD]">
                  {{ activeOrder.span?.code }}
                  {{ $t('gameOrders.period') }}
                </span>
              </div>
              <div class="font-roboto text-[11px] text-bw-300">
                {{ dayjs(activeOrder.slips[0]?.created_at).format('MM-DD HH:mm:ss') }}
              </div>
            </div>

            <div class="mb-4 flex gap-4">
              <div class="text-white">{{ activeOrder.id }}</div>
              <div :class="getOrderStatusClass(activeOrder.status as OrderStatus)">
                {{ getOrderStatusText(activeOrder.status as OrderStatus) }}
              </div>
            </div>

            <OrderSlipsModalBetContentSummaryCell :order="activeOrder" is-mobile />

            <!-- 碰類玩法顯示 下注金額*注數 -->
            <div v-if="isSameSlipAmount(activeOrder)" class="pt-[5px] font-medium">
              <span class="text-white">$</span>
              <span class="mx-0.5 text-white">X</span>
              <span class="text-[#E4D37B]">
                {{ activeOrder.slips_total }}
              </span>
              <span class="mx-0.5 text-[#E4D37B]">{{ $t('gameOrders.bets') }}</span>
              <span class="mx-0.5 text-white">=</span>
              <span class="text-white">
                ${{ activeOrder.amount ? parseFloat(activeOrder.amount).toLocaleString() : '-' }}
              </span>
            </div>

            <div v-else class="pt-1">
              <span class="mr-1 font-bold text-[#E4D37B]">
                {{
                  $t('gameOrders.totalBetsCount', {
                    count: activeOrder.slips_total,
                  })
                }}
              </span>
              <span class="font-bold text-white">
                ${{ activeOrder.amount ? parseFloat(activeOrder.amount).toLocaleString() : '-' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div
        class="table-row-grid h-[48px] items-center border-b border-[#FFEC87] bg-[#646464] text-white"
      >
        <div></div>
        <div>{{ $t('betSlip.odds') }}</div>
        <div>{{ $t('betSlip.content') }}</div>
        <div class="text-right">
          <div>
            {{ $t('betSlip.bet') }}/{{ $t('betSlip.potentialWin') }}/{{ $t('betSlip.result') }}
          </div>
        </div>
      </div>

      <div class="max-h-[330px] overflow-y-auto bg-[#262626]">
        <div
          v-for="(slip, idx) in orderSlips"
          :key="slip.id"
          class="table-row-grid h-[60px] border-b border-[#646464]"
        >
          <div class="text-bw-300">{{ idx + 1 }}</div>

          <!-- 賠率 -->
          <div class="flex items-center gap-1 text-white">
            <span>{{ getPlayTypeText(activeOrder) }}</span>
            <span>@</span>
            <!-- 中獎賠率 -->
            <span class="text-wave-red">
              {{ slip.reward_rate ? toFixedWithoutTrailingZero(slip.reward_rate, 2) : '-' }}
            </span>
          </div>

          <!-- 投注內容 -->
          <div class="text-txt-plateB">
            <template v-if="playId === 'QIUSE'">
              {{ $t(`qiuse.${slip.data.data!.symbol}`) }}
            </template>

            <template v-else-if="playId.startsWith('DUOXUAN')">
              {{ slip.data.data?.set?.join(', ') }}
            </template>

            <template v-else-if="playId.endsWith('_SHUANGMIAN')">
              {{ $t(`shuangmian.${slip.data.data!.symbol}`) }}
            </template>

            <template v-else-if="playId.endsWith('_LIANPENG')">
              {{ slip.data?.data?.sets?.join(', ') }}
            </template>

            <template v-else-if="playId.endsWith('_ZHUPENG')">
              {{ slip.data.data?.sets?.join(', ') }}
            </template>

            <template v-else-if="playId.endsWith('_LIANZHUPENG')">
              {{ slip.data.data?.sets?.[0]?.join(', ') }}
            </template>

            <template v-else>
              <template v-if="slip.data.data!.number">
                {{ slip.data.data!.number }}
              </template>
              <template v-else>
                {{ slip.data.data!.symbol }}
              </template>
            </template>
          </div>

          <!-- 投注 可贏 結果-->
          <div class="text-right text-white">
            <div>
              {{
                slip.amount
                  ? parseFloat(toFixedWithoutTrailingZero(slip.amount)).toLocaleString()
                  : '-'
              }}
            </div>
            <div>{{ getSlipPotentialWin(slip) }}</div>
            <div>
              {{
                slip.remain_amount
                  ? parseFloat(toFixedWithoutTrailingZero(getSlipResult(slip))).toLocaleString()
                  : '-'
              }}
            </div>
          </div>
        </div>
      </div>

      <!-- 分頁區塊 -->
      <div class="flex items-center justify-between bg-[#2E2E2E] px-3 py-2">
        <button
          class="grid h-9 w-9 place-items-center rounded-full bg-[#6E6E6E] disabled:opacity-40"
          :disabled="pagination.index <= 1"
          @click="handleClickPrevPage"
        >
          <img src="@/assets/images/mobile/arrow-left-active-icon.svg" class="cursor-pointer" />
        </button>
        <div class="flex items-center gap-2">
          <span class="text-sm text-white">
            {{ pagination.index }}
          </span>
          <span class="text-sm text-bw-300">/</span>
          <span class="text-sm text-bw-300">
            {{ Math.ceil(pagination.total / pagination.size) || 1 }}
          </span>
        </div>
        <button
          class="grid h-9 w-9 place-items-center rounded-full bg-[#6E6E6E] disabled:opacity-40"
          :disabled="pagination.index >= Math.ceil(pagination.total / pagination.size)"
          @click="handleClickNextPage"
        >
          <img src="@/assets/images/mobile/arrow-right-active-icon.svg" class="cursor-pointer" />
        </button>
      </div>
    </div>
  </MobileBottomSheet>
</template>

<style scoped>
.table-row-grid {
  @apply grid grid-cols-[24px_repeat(3,1fr)] items-center gap-1 px-2 text-[12px];
}
</style>
