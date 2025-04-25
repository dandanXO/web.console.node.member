<script setup lang="ts">
import dayjs from 'dayjs'
import { ref } from 'vue'
import { SpanStatus, type Order, type OrderDataType, type OrderDetailSlip } from '@/types'
import { usePlayTypeText } from '@/composables'

import BaseModal from '@/components/BaseModal'
import { DynamicSlipsContent } from './SlipsContent'

interface Props {
  onConfirm: () => void
  onCancel: () => void
  order?: Order<OrderDataType<any>>
  orderSlips?: OrderDetailSlip[]
}

defineProps<Props>()

const { getPlayTypeText } = usePlayTypeText()

const modal = ref<InstanceType<typeof BaseModal> | null>(null)

const showModal = () => {
  modal.value?.showModal()
}

const close = () => {
  modal.value?.close()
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
          <tr class="border-none text-[13px] font-medium">
            <td></td>

            <!-- 賠率 -->
            <td></td>

            <!-- 投注內容 -->
            <td></td>

            <!-- 投注 -->
            <td></td>

            <!-- 可贏 -->
            <td></td>
          </tr>
        </tbody>
      </table>
    </div>
  </BaseModal>
</template>
