<script setup lang="ts">
import dayjs from 'dayjs'
import BigNumber from 'bignumber.js'
import { computed, onMounted, ref } from 'vue'

import { useSocketStore } from '@/stores'
import {
  ErrorCode,
  OrderStatus,
  type Order,
  type OrderDataType,
  type OrderDetailSlip,
  type Pagination,
  type SocketResponseData,
} from '@/types'
import { usePlayTypeText, useIsComponentActive, useOrderSlips } from '@/composables'
import { useOrderStore } from '@/stores'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

import EmptySlipsIcon from '@/assets/images/empty-slips-icon.svg'
import { OrderSlipsModal } from './OrderSlipsModal'
import CollapsibleSlips from './CollapsibleSlips.vue'

const socketStore = useSocketStore()
const orderStore = useOrderStore()

const { getPlayTypeText } = usePlayTypeText()
const { isComponentActive } = useIsComponentActive()
const { currentOrder, orderSlips, currentPage, total, clearOrderSlips, getOrderSlipsFromWs } =
  useOrderSlips()

const orderSlipsModalRef = ref<InstanceType<typeof OrderSlipsModal> | null>(null)

const getOrderBetResultObject = (order: Order<OrderDataType>) => {
  const expectRewardAmount2 = new BigNumber(order.expect_reward_amount_2 || 0)
  const remainAmount = new BigNumber(order.remain_amount || 0)
  const rewardAmount = new BigNumber(order.reward_amount || 0)
  const refundAmount = new BigNumber(order.refund_amount || 0)

  return {
    potentialWin: expectRewardAmount2.minus(remainAmount).toString(), // 可贏
    returnAmount: rewardAmount.toString(), // 返還
    result: refundAmount.minus(remainAmount).toString(), // 結果
  }
}

const summaryResult = computed(() => {
  if (
    !orderStore.gameOrderTotalSummary ||
    !orderStore.gameOrderTotalSummary.amount ||
    !orderStore.gameOrderTotalSummary.refund_amount
  )
    return '-'

  return new BigNumber(orderStore.gameOrderTotalSummary?.amount || 0).minus(
    new BigNumber(orderStore.gameOrderTotalSummary?.remain_amount || 0),
  )
})

const handleOpenOrderDetailModal = (order: Order<OrderDataType<any>>) => {
  getOrderSlipsFromWs({ order })
}

const handleCloseOrderSlipsModal = () => {
  orderSlipsModalRef.value?.close()
  clearOrderSlips()
}

const bindEvents = () => {
  // WS: 01.03
  socketStore.on(
    'RSP.GET.user.order.slips',
    (data: SocketResponseData<{ slips: OrderDetailSlip[]; page: Pagination }>) => {
      if (!isComponentActive.value) return

      if (data.err === ErrorCode.success) {
        orderSlips.value = data.msg.slips
        currentPage.value = data.msg.page.index || 1
        total.value = data.msg.page.total
        orderSlipsModalRef.value?.showModal()
      }
    },
  )
}

onMounted(() => {
  bindEvents()
})
</script>

<template>
  <div class="flex-col">
    <div class="flex items-center justify-between bg-[#7E7E7E] px-[15px] py-[10px]">
      <div class="flex-1 text-left">
        <div class="font-noto-sans-tc text-[14px] font-[700] text-white">
          {{ $t('gameOrders.sum') }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-medium text-white">
          {{ $t('gameOrders.betAmount') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ orderStore.gameOrderTotalSummary?.amount }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-medium text-white">
          {{ $t('gameOrders.return') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ orderStore.gameOrderTotalSummary?.reward_amount }}
        </div>
      </div>
      <div class="flex flex-1 items-center justify-center">
        <div class="mr-[15px] font-noto-sans-tc text-[11px] font-medium text-white">
          {{ $t('gameOrders.result') }}
        </div>
        <div class="font-roboto text-[16px] font-[700] text-[#FFEC87]">
          {{ summaryResult }}
        </div>
      </div>
    </div>
    <div class="bg-white p-0">
      <table class="table table-sm">
        <thead>
          <tr class="border-none bg-bw-100">
            <th>
              <!-- Order -->
            </th>
            <th class="text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.betInfo') }}
            </th>
            <th class="text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.betContent') }}
            </th>
            <th class="text-right text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.betAmount') }}
            </th>
            <th class="text-right text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.balanceAfterBet') }}
            </th>
            <th class="text-right text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.potentialWin') }}
            </th>
            <th class="text-right text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.return') }}
            </th>
            <th class="text-right text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.result') }}
            </th>
            <th>
              <!-- Delete button -->
            </th>
          </tr>
        </thead>
        <tbody v-if="orderStore.gameOrders?.length">
          <tr
            v-for="(order, index) in orderStore.gameOrders"
            :key="order.id"
            class="border-bw-100 hover:bg-txt-attention-lightest"
          >
            <th class="w-[60px]">{{ orderStore.gameOrders.length - index }}</th>

            <!-- 注單訊息 -->
            <!-- NOTE: Set width to 1px for shrinking the cell to min-content (ref: https://stackoverflow.com/a/43615091) -->
            <th
              class="w-[250px] text-nowrap p-2.5 align-top text-[13px] font-medium text-txt-card-base"
            >
              <div class="font-bold text-txt-card-tit">
                {{ $t(`games.${order.game?.id}`) }} {{ order.span?.code }} 期
              </div>

              <div>
                {{ $t('gameOrders.bet') }}:
                {{ dayjs(order.slips[0]?.created_at || '').format('MM-DD HH:mm:ss') }}
              </div>
              <div>
                {{ $t('gameOrders.payout') }}:
                <span
                  :class="
                    order.status !== OrderStatus.REDEEMED ? 'text-txt-attention' : 'text-wave-green'
                  "
                >
                  {{
                    order.status !== OrderStatus.REDEEMED
                      ? $t('gameOrders.unsettled')
                      : $t('gameOrders.settled')
                  }}
                </span>
              </div>
              <div>{{ $t('gameOrders.orderNumber') }}: {{ order.id }}</div>
            </th>

            <!-- 投注內容 -->
            <th class="w-[290px] text-[13px] font-medium text-txt-tit">
              <template v-if="order.slips.length > 0">
                <div class="font-medium text-txt-card-base">
                  {{ getPlayTypeText(order) }}
                </div>

                <CollapsibleSlips
                  :order="order"
                  @open-order-slips-modal="handleOpenOrderDetailModal"
                />
              </template>
            </th>
            <td class="w-[150px] text-right text-[15px] font-[700] text-txt-tit">
              {{ order.amount }}
            </td>
            <td class="w-[150px] text-right text-[13px] font-medium text-txt-card-base">
              {{ toFixedWithoutTrailingZero(order.balance_after_created || 0, 0) }}
            </td>
            <td class="w-[150px] text-right text-[13px] font-medium text-txt-card-base">
              {{ toFixedWithoutTrailingZero(getOrderBetResultObject(order).potentialWin || 0, 0) }}
            </td>
            <td class="w-[150px] text-right text-[13px] font-medium text-txt-link">
              {{ toFixedWithoutTrailingZero(getOrderBetResultObject(order).returnAmount || 0, 0) }}
            </td>
            <td class="w-[150px] text-right text-[13px] font-medium text-txt-link">
              {{ toFixedWithoutTrailingZero(getOrderBetResultObject(order).result || 0, 0) }}
            </td>
            <td>
              <div class="delete-icon text-red h-[18px] w-[18px] cursor-pointer"></div>
            </td>
          </tr>
        </tbody>
        <!-- 無投注紀錄 placeholder -->
        <tbody v-else>
          <tr>
            <td colspan="999" class="h-[400px] bg-white">
              <div class="flex items-center justify-center">
                <div class="text-center">
                  <img :src="EmptySlipsIcon" />
                  <div class="mt-1 text-xs font-bold text-txt-attention">
                    {{ $t('gameOrders.emptyOrders') }}
                  </div>
                </div>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <OrderSlipsModal
    ref="orderSlipsModalRef"
    :order="currentOrder"
    :order-slips="orderSlips"
    @confirm="handleCloseOrderSlipsModal"
    @cancel="handleCloseOrderSlipsModal"
    :current-page="currentPage"
    :total="total"
    @update:current-page="getOrderSlipsFromWs({ order: currentOrder!, page: $event })"
  />
</template>

<style lang="scss" scoped>
.delete-icon {
  mask: url('@/assets/images/delete-bet-icon.svg');
  mask-size: cover;
  mask-position: center;
  background-color: theme('colors.bw-200');

  &:hover {
    background-color: theme('colors.bw-800');
  }
}
</style>
