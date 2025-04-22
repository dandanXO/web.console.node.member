<script setup lang="ts">
import dayjs from 'dayjs'
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { SpanStatus } from '@/types'
import { useOrderStore } from '@/stores'
import { usePlayTypeText } from '@/composables'

import BaseModal from '@/components/BaseModal'

interface Props {
  onConfirm: () => void
  onCancel: () => void
}

defineProps<Props>()

const orderStore = useOrderStore()
const { orderDetail } = storeToRefs(orderStore)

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
        {{ $t('orderDetailModal.orderDetail') }}
      </div>
      <div
        class="absolute bottom-[-10px] left-[-20px] right-[-20px] border-b border-[#ECECEC]"
      ></div>
    </template>

    <div v-if="orderDetail" class="flex flex-col px-5 py-4">
      <!-- 注單內容 -->
      <table class="table table-sm">
        <thead>
          <tr class="border-none bg-bw-100">
            <th class="w-[250px] text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.betInfo') }}
            </th>
            <th class="w-[480px] text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.betContent') }}
            </th>
            <th class="w-[115px] text-right text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.slipsTotal') }}
            </th>
            <th class="w-[115px] text-right text-[13px] font-medium text-txt-tit">
              {{ $t('gameOrders.betAmount') }}
            </th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <!-- 注單訊息 -->
            <td
              class="w-[250px] text-nowrap p-2.5 align-top text-[13px] font-medium text-txt-card-base"
            >
              <div>
                {{ $t('gameOrders.bet') }}:
                {{ dayjs(orderDetail.created_at || '').format('MM-DD HH:mm:ss') }}
              </div>
              <div>
                {{ $t('gameOrders.payout') }}:
                <span
                  :class="
                    orderDetail.status !== SpanStatus.closedAndRedeemed
                      ? 'text-txt-attention'
                      : 'text-wave-green'
                  "
                >
                  {{
                    orderDetail.status !== SpanStatus.closedAndRedeemed
                      ? $t('gameOrders.unsettled')
                      : $t('gameOrders.settled')
                  }}
                </span>
              </div>
              <div>{{ $t('gameOrders.orderNumber') }}: {{ orderDetail.id }}</div>
            </td>

            <!-- 投注內容 -->
            <td class="w-[480px] align-top text-[13px] font-medium">
              <div class="font-bold text-txt-card-tit">
                {{ $t(`games.${orderDetail.game?.id}`) }} {{ orderDetail.span?.code }} 期
              </div>
              <div class="text-txt-card-base">
                <!-- {{ getPlayTypeText({ ...orderDetail, slips: orderDetail.data.slips }) }} -->
              </div>
              <div class="text-[13px] text-wave-blue">
                {{ orderDetail.data.slips.map((slip) => slip.data.number).join(', ') }}
              </div>
            </td>

            <!-- 注數 -->
            <td class="w-[115px] text-right text-[13px] font-medium">
              {{ $t('gameOrders.total') }}
              <span class="text-wave-blue">
                {{ orderDetail.data.slips.length }}
              </span>
              {{ $t('gameOrders.bets') }}
            </td>

            <!-- 投注額 -->
            <td class="w-[115px] text-right text-[13px] font-bold text-txt-attention">
              ${{ orderDetail.amount ? parseFloat(orderDetail.amount).toLocaleString() : '-' }}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 注單明細 -->
    </div>
  </BaseModal>
</template>
