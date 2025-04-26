<script setup lang="ts">
import dayjs from 'dayjs'
import { ref } from 'vue'
import BigNumber from 'bignumber.js'
import { SpanStatus, type Order, type OrderDataType, type OrderDetailSlip } from '@/types'
import { usePlayTypeText } from '@/composables'
import { toFixedWithoutTrailingZero } from '@/utils/numbers'

import BaseModal from '@/components/BaseModal'
import TablePagination from '@/components/TablePagination'
import { DynamicSlipsContent } from './SlipsContent'

interface Props {
  onConfirm: () => void
  onCancel: () => void
  order?: Order<OrderDataType<any>>
  orderSlips?: OrderDetailSlip[]
}

defineProps<Props>()

const currentPage = defineModel<number>('currentPage')

const { getPlayTypeText } = usePlayTypeText()

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const showModal = () => {
  modal.value?.showModal()
}

const close = () => {
  modal.value?.close()
}

const getSlipPotentialWin = (slip: OrderDetailSlip) => {
  const potentialWin = new BigNumber(slip.expect_reward_amount_1).minus(slip.remain_amount)
  if (potentialWin.isNaN()) return '-'
  return potentialWin.toNumber().toLocaleString('en', { maximumFractionDigits: 2 })
}

defineExpose({ showModal, close })
</script>
<template>
  <BaseModal
    ref="modal"
    :confirm-button-text="$t('modal.confirm')"
    show-close-button
    :show-cancel-button="false"
    @onConfirmModal="onConfirm"
    @onCloseModal="onCancel"
    class="min-w-[1000px]"
  >
    <template #title>
      <div class="flex items-center text-[16px] font-[700] text-txt-card-tit">
        {{ $t('orderSlipsModal.orderSlipList') }}
      </div>
      <div
        class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
      ></div>
    </template>

    <div v-if="order && orderSlips" class="flex flex-col py-4">
      <!-- 注單內容 -->
      <table class="table table-sm table-fixed">
        <colgroup>
          <col class="w-[250px]" />
          <col class="w-[480px]" />
          <col class="w-[115px]" />
          <col class="w-[115px]" />
        </colgroup>

        <thead>
          <tr class="border-none bg-bw-100 text-[13px] text-txt-tit">
            <th class="font-medium">
              {{ $t('gameOrders.betInfo') }}
            </th>
            <th class="font-medium">
              {{ $t('gameOrders.betContent') }}
            </th>
            <th class="text-right font-medium">
              {{ $t('gameOrders.slipsTotal') }}
            </th>
            <th class="text-right font-medium">
              {{ $t('gameOrders.betAmount') }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr class="border-b-[#ECECEC] text-[13px] font-medium">
            <!-- 注單訊息 -->
            <td class="text-nowrap p-2.5 align-top text-txt-card-base">
              <div class="font-bold text-txt-card-tit">
                {{ $t(`games.${order.game?.id}`) }} {{ order.span?.code }} 期
              </div>
              <div>
                {{ $t('gameOrders.bet') }}:
                {{ dayjs(orderSlips[0].created_at || '').format('MM-DD HH:mm:ss') }}
              </div>
              <div>
                {{ $t('gameOrders.payout') }}:
                <span
                  :class="
                    order.status !== SpanStatus.closedAndRedeemed
                      ? 'text-txt-attention'
                      : 'text-wave-green'
                  "
                >
                  {{
                    order.status !== SpanStatus.closedAndRedeemed
                      ? $t('gameOrders.unsettled')
                      : $t('gameOrders.settled')
                  }}
                </span>
              </div>
              <div>{{ $t('gameOrders.orderNumber') }}: {{ order.id }}</div>
            </td>

            <!-- 投注內容 -->
            <td class="align-top">
              <div class="text-txt-card-base">
                {{ getPlayTypeText(order) }}
              </div>
              <div class="text-[13px] text-wave-blue">
                {{ order.data!.slips.map((slip: any) => slip.data.number).join(', ') }}
              </div>
              <DynamicSlipsContent :order="order" show-all />
            </td>

            <!-- 注數 -->
            <td class="text-right">
              {{ $t('gameOrders.total') }}
              <span class="text-wave-blue">
                {{ order.data!.slips.length }}
              </span>
              {{ $t('gameOrders.bets') }}
            </td>

            <!-- 投注額 -->
            <td class="text-right text-txt-attention">
              ${{ order.amount ? parseFloat(order.amount).toLocaleString() : '-' }}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 注單明細 -->
      <table class="table table-sm mt-[30px] table-fixed">
        <colgroup>
          <col class="w-[45px]" />
          <col class="w-[342px]" />
          <col class="w-[342px]" />
          <col class="w-[115px]" />
          <col class="w-[115px]" />
        </colgroup>

        <thead>
          <tr class="border-none bg-bw-100 text-[13px] text-txt-tit">
            <th />
            <th class="font-medium">
              {{ $t('gameOrders.odds') }}
            </th>
            <th class="font-medium">
              {{ $t('gameOrders.betContent') }}
            </th>
            <th class="text-right font-medium">
              {{ $t('gameOrders.bet') }}
            </th>
            <th class="text-right font-medium">
              {{ $t('gameOrders.potentialWin') }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            class="border-b border-b-[#ECECEC] text-[13px] font-medium text-txt-card-base"
            v-for="(slip, index) in orderSlips"
            :key="slip.id"
          >
            <td>
              {{ index + 1 }}
            </td>

            <!-- 賠率 -->
            <td>
              <span>{{ $t(`play.${slip.play_id}`) }}</span>
              <span class="mx-0.5">@</span>
              <span class="text-txt-attention">
                {{ slip.reward_rate ? toFixedWithoutTrailingZero(slip.reward_rate) : '-' }}
              </span>
            </td>

            <!-- 投注內容 -->
            <td class="text-wave-blue">
              {{ slip.data.data.number }}
            </td>

            <!-- 投注 -->
            <td class="text-right">
              {{
                slip.data.data.amount
                  ? parseFloat(toFixedWithoutTrailingZero(slip.data.data.amount)).toLocaleString()
                  : '-'
              }}
            </td>

            <!-- 可贏 -->
            <td class="text-right">
              {{ getSlipPotentialWin(slip) }}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 注單明細分頁 -->
      <TablePagination
        class="mt-4 px-2.5"
        show-rows-per-page
        :total-count="100"
        v-model:current-page="currentPage"
        :page-size="10"
      />
    </div>
  </BaseModal>
</template>
