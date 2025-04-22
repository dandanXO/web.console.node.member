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
const { currentOrder, currentOrderSlips } = storeToRefs(orderStore)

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

    <div v-if="currentOrder && currentOrderSlips" class="flex flex-col px-5 py-4">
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
                {{ dayjs(currentOrderSlips[0].created_at || '').format('MM-DD HH:mm:ss') }}
              </div>
              <div>
                {{ $t('gameOrders.payout') }}:
                <span
                  :class="
                    currentOrder.status !== SpanStatus.closedAndRedeemed
                      ? 'text-txt-attention'
                      : 'text-wave-green'
                  "
                >
                  {{
                    currentOrder.status !== SpanStatus.closedAndRedeemed
                      ? $t('gameOrders.unsettled')
                      : $t('gameOrders.settled')
                  }}
                </span>
              </div>
              <div>{{ $t('gameOrders.orderNumber') }}: {{ currentOrder.id }}</div>
            </td>

            <!-- 投注內容 -->
            <td class="w-[480px] align-top text-[13px] font-medium">
              <div class="font-bold text-txt-card-tit">
                {{ $t(`games.${currentOrder.game?.id}`) }} {{ currentOrder.span?.code }} 期
              </div>
              <div class="text-txt-card-base">
                {{ getPlayTypeText(currentOrder) }}
              </div>
              <div class="text-[13px] text-wave-blue">
                {{ currentOrder.data!.slips.map((slip: any) => slip.data.number).join(', ') }}
              </div>
            </td>

            <!-- 注數 -->
            <td class="w-[115px] text-right text-[13px] font-medium">
              {{ $t('gameOrders.total') }}
              <span class="text-wave-blue">
                {{ currentOrder.data!.slips.length }}
              </span>
              {{ $t('gameOrders.bets') }}
            </td>

            <!-- 投注額 -->
            <td class="w-[115px] text-right text-[13px] font-bold text-txt-attention">
              ${{ currentOrder.amount ? parseFloat(currentOrder.amount).toLocaleString() : '-' }}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- 注單明細 -->
    </div>
  </BaseModal>
</template>
